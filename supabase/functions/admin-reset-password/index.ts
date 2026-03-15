import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const authHeader = req.headers.get("Authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY")!;
    const brevoApiKey = Deno.env.get("BREVO_API_KEY");
    const siteUrl = Deno.env.get("SITE_URL") || "https://lm.ai-studio.wiki";

    // Validate caller JWT
    const callerClient = createClient(supabaseUrl, supabaseAnonKey, {
      global: { headers: { Authorization: authHeader } },
    });

    const token = authHeader.replace("Bearer ", "");
    const { data: claimsData, error: claimsError } = await callerClient.auth.getClaims(token);

    if (claimsError || !claimsData?.claims) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const callerId = claimsData.claims.sub;

    const adminClient = createClient(supabaseUrl, supabaseServiceKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });

    // Verify admin role
    const { data: roleData } = await adminClient
      .from("user_roles")
      .select("role")
      .eq("user_id", callerId)
      .eq("role", "admin")
      .single();

    if (!roleData) {
      return new Response(JSON.stringify({ error: "Forbidden: Admin access required" }), {
        status: 403,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const { action, email } = await req.json();

    // ── RESET PASSWORD ────────────────────────────────────────────────────────
    if (action === "reset-password") {
      if (!email) {
        return new Response(JSON.stringify({ error: "Email is required" }), {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }

      const redirectTo = `${siteUrl}/reset-password`;
      console.log(`[RESET_PASSWORD] email: ${email} redirectTo: ${redirectTo}`);

      // Generate recovery link via admin API
      const { data: linkData, error: linkError } = await adminClient.auth.admin.generateLink({
        type: "recovery",
        email,
        options: { redirectTo },
      });

      if (linkError || !linkData?.properties?.action_link) {
        console.error("[RESET_PASSWORD] generateLink error:", linkError?.message);
        return new Response(JSON.stringify({ error: linkError?.message || "Failed to generate reset link" }), {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }

      const recoveryLink = linkData.properties.action_link;
      console.log("[RESET_PASSWORD] Recovery link generated successfully");

      if (!brevoApiKey) {
        console.warn("[RESET_PASSWORD] BREVO_API_KEY not set — skipping email");
        return new Response(JSON.stringify({ success: true, warning: "Email not sent — BREVO_API_KEY missing" }), {
          status: 200,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }

      const year = new Date().getFullYear();
      const htmlBody = `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="margin:0;padding:0;background:#0f172a;font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">
  <div style="max-width:560px;margin:40px auto;background:#1e293b;border-radius:8px;overflow:hidden;border:1px solid #334155;">
    <div style="background:#dc2626;padding:24px 32px;">
      <div style="font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#fff;opacity:0.8;margin-bottom:4px;">THE LEADERSHIP MATRIX</div>
      <div style="font-size:22px;font-weight:800;color:#ffffff;">Password Reset Request</div>
    </div>
    <div style="padding:32px;">
      <p style="color:#cbd5e1;font-size:14px;line-height:1.6;margin:0 0 24px;">
        A password reset was requested for your Leadership Matrix account (<strong style="color:#f1f5f9;">${email}</strong>).<br><br>
        Click the button below to set a new password. This link expires in <strong style="color:#f1f5f9;">1 hour</strong>.
      </p>
      <a href="${recoveryLink}" style="display:inline-block;background:#dc2626;color:#ffffff;font-size:14px;font-weight:700;text-decoration:none;padding:14px 32px;border-radius:6px;">
        Reset Password
      </a>
      <p style="color:#64748b;font-size:12px;line-height:1.6;margin:24px 0 0;">
        If you did not request this, you can safely ignore this email.
      </p>
    </div>
    <div style="padding:16px 32px;border-top:1px solid #334155;text-align:center;">
      <p style="color:#475569;font-size:11px;margin:0;">© ${year} Davor Mulalić · The Leadership Matrix · AISBP Framework</p>
    </div>
  </div>
</body>
</html>`;

      const payload = {
        sender: { name: "The Leadership Matrix", email: "mulalic.davor@outlook.com" },
        to: [{ email }],
        subject: "Reset your Leadership Matrix password",
        htmlContent: htmlBody,
      };

      const res = await fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: {
          "api-key": brevoApiKey,
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errText = await res.text();
        console.error(`[RESET_PASSWORD] Brevo API error: ${res.status} ${errText}`);
        return new Response(JSON.stringify({ error: `Brevo error: ${res.status}` }), {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }

      console.log(`[RESET_PASSWORD] Email sent successfully via Brevo to: ${email}`);
      return new Response(JSON.stringify({ success: true }), {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ error: "Unknown action" }), {
      status: 400,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

  } catch (error) {
    console.error("[ERROR]", error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});

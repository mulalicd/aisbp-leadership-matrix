import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

// ─── Brevo welcome email ──────────────────────────────────────────────────────
async function sendWelcomeEmail(
  toEmail: string,
  displayName: string,
  password: string
): Promise<void> {
  const brevoApiKey = Deno.env.get("BREVO_API_KEY");
  if (!brevoApiKey) {
    console.warn("[WELCOME_EMAIL] BREVO_API_KEY not set — skipping email");
    return;
  }

  const siteUrl = Deno.env.get("SITE_URL") || "https://lm.ai-studio.wiki";
  const year = new Date().getFullYear();

  const htmlBody = `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="margin:0;padding:0;background:#0f172a;font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">
  <div style="max-width:560px;margin:40px auto;background:#1e293b;border-radius:8px;overflow:hidden;border:1px solid #334155;">
    <div style="background:#dc2626;padding:24px 32px;">
      <div style="font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#fff;opacity:0.8;margin-bottom:4px;">THE LEADERSHIP MATRIX</div>
      <div style="font-size:22px;font-weight:800;color:#ffffff;">Your Account is Ready</div>
    </div>
    <div style="padding:32px;">
      <p style="color:#cbd5e1;font-size:14px;line-height:1.6;margin:0 0 24px;">
        Hello <strong style="color:#f1f5f9;">${displayName}</strong>,<br><br>
        Your operator account for <strong style="color:#f1f5f9;">The Leadership Matrix</strong> has been created.
        Use the credentials below to sign in.
      </p>
      <div style="background:#0f172a;border:1px solid #334155;border-radius:6px;padding:20px;margin-bottom:24px;">
        <div style="margin-bottom:12px;">
          <div style="font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#64748b;margin-bottom:4px;">Login URL</div>
          <div style="font-size:14px;color:#e2e8f0;">${siteUrl}</div>
        </div>
        <div style="margin-bottom:12px;">
          <div style="font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#64748b;margin-bottom:4px;">Email</div>
          <div style="font-size:14px;color:#e2e8f0;">${toEmail}</div>
        </div>
        <div>
          <div style="font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#64748b;margin-bottom:4px;">Temporary Password</div>
          <div style="font-size:16px;font-weight:700;color:#f97316;letter-spacing:1px;">${password}</div>
        </div>
      </div>
      <p style="color:#94a3b8;font-size:12px;line-height:1.6;margin:0 0 24px;">
        Please change your password after first login via the <strong style="color:#cbd5e1;">Forgot Password</strong> link on the login page.
      </p>
      <a href="${siteUrl}" style="display:inline-block;background:#dc2626;color:#ffffff;font-size:14px;font-weight:700;text-decoration:none;padding:12px 28px;border-radius:6px;">
        Sign In Now
      </a>
    </div>
    <div style="padding:16px 32px;border-top:1px solid #334155;text-align:center;">
      <p style="color:#475569;font-size:11px;margin:0;">© ${year} Davor Mulalić · The Leadership Matrix · AISBP Framework</p>
    </div>
  </div>
</body>
</html>`;

  const payload = {
    sender: { name: "The Leadership Matrix", email: "mulalic.davor@outlook.com" },
    to: [{ email: toEmail, name: displayName }],
    subject: "Your Leadership Matrix Account",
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
    console.error(`[WELCOME_EMAIL] Brevo API error: ${res.status} ${errText}`);
  } else {
    console.log(`[WELCOME_EMAIL] Email sent successfully via Brevo to: ${toEmail}`);
  }
}

// ─── Main handler ─────────────────────────────────────────────────────────────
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

    // Validate caller's JWT using getClaims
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

    const userId = claimsData.claims.sub;

    // Check admin role using service role client (bypasses RLS)
    const adminClient = createClient(supabaseUrl, supabaseServiceKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });

    const { data: roleData } = await adminClient
      .from("user_roles")
      .select("role")
      .eq("user_id", userId)
      .eq("role", "admin")
      .single();

    if (!roleData) {
      return new Response(JSON.stringify({ error: "Forbidden: Admin access required" }), {
        status: 403,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Parse request body
    const { email, password, displayName } = await req.json();

    if (!email || !password) {
      return new Response(
        JSON.stringify({ error: "Email and password are required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (password.length < 8) {
      return new Response(
        JSON.stringify({ error: "Password must be at least 8 characters" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Create the user with service role (admin API)
    const { data: newUser, error: createError } =
      await adminClient.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
        user_metadata: {
          display_name: displayName || email.split("@")[0],
        },
      });

    if (createError) {
      return new Response(JSON.stringify({ error: createError.message }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const resolvedName = displayName || email.split("@")[0];

    // Send welcome email via Brevo (non-blocking — user is already created)
    await sendWelcomeEmail(email, resolvedName, password);

    return new Response(
      JSON.stringify({
        success: true,
        user: {
          id: newUser.user.id,
          email: newUser.user.email,
          displayName: newUser.user.user_metadata?.display_name || resolvedName,
        },
      }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});

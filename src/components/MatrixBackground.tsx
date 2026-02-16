const MatrixBackground = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
      {/* AISBP signature red vertical bar */}
      <div className="absolute left-0 top-0 bottom-0 w-2 bg-primary" />
      
      {/* Subtle geometric grid */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="w-full h-full" style={{
          backgroundImage: `
            linear-gradient(90deg, hsl(0 0% 0%) 1px, transparent 1px),
            linear-gradient(hsl(0 0% 0%) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }} />
      </div>

      {/* Diagonal accent line */}
      <div className="absolute -top-20 -right-20 w-[600px] h-[600px] opacity-[0.015] rotate-12">
        <div className="w-full h-1 bg-primary absolute top-1/2" />
      </div>
    </div>
  );
};

export default MatrixBackground;

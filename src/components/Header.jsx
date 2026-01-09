export default function Header() {
  return (
    <div className="fixed top-0 left-0 right-0 h-[10vh] z-50
                    bg-gradient-to-br from-[#0f3460] to-[#16213e]
                    flex items-center shadow-2xl">

      {/* Player */}
      <div className="w-[15%] flex items-center justify-center border-r border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500
                          border-2 border-white/30 shadow-cyan-400/50 shadow-lg"/>
          <div>
            <div className="font-semibold">J. Smith</div>
            <div className="text-cyan-400 text-xs">FWD • #10</div>
          </div>
        </div>
      </div>

      {/* Energy */}
      <div className="w-[70%] px-10 space-y-2">
        <Energy label="Real Energy" value={68} color="cyan" />
        <Energy label="Explode Power" value={82} color="green" />
      </div>

      {/* Timer */}
      <div className="w-[15%] flex flex-col items-center border-l border-white/10">
        <span className="text-cyan-400 text-xs">MATCH TIME</span>
        <span className="text-2xl font-mono font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          45:32
        </span>
      </div>
    </div>
  );
}

function Energy({ label, value, color }) {
  return (
    <div className="flex items-center gap-4">
      <span className={`w-32 text-right font-bold text-${color}-400`}>
        {label}
      </span>
      <div className="flex-1 h-4 bg-black/40 rounded-full overflow-hidden">
        <div
          className={`h-full bg-gradient-to-r from-${color}-500 to-${color}-300`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

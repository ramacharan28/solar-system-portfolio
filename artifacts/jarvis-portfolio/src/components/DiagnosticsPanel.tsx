import { useFluctuatingValue } from '../hooks/useFluctuatingValue';

function StatBar({ label, value, colorClass = "bg-cyan-400" }: { label: string, value: number, colorClass?: string }) {
  return (
    <div className="mb-4">
      <div className="flex justify-between text-xs mb-1 opacity-80">
        <span>{label}</span>
        <span>{value.toFixed(1)}%</span>
      </div>
      <div className="h-1.5 w-full bg-cyan-950/50 rounded-full overflow-hidden border border-cyan-900">
        <div 
          className={`h-full ${colorClass} shadow-[0_0_10px_currentColor] transition-all duration-500`} 
          style={{ width: `${value}%` }} 
        />
      </div>
    </div>
  );
}

export function DiagnosticsPanel() {
  const cpuLoad = useFluctuatingValue(60, 15, 1000);
  const memory = useFluctuatingValue(70, 10, 2000);
  const orbitalSync = useFluctuatingValue(95, 4, 1500);
  const starCoreTemp = useFluctuatingValue(96, 3, 800);
  const gravityField = useFluctuatingValue(91, 6, 1200);

  return (
    <div className="fixed left-6 top-1/2 -translate-y-1/2 w-64 panel-bg p-4 rounded-lg z-30 font-mono text-cyan-400 hidden lg:block">
      <h3 className="text-sm font-bold tracking-widest border-b border-cyan-500/30 pb-2 mb-4 glow-text">AI DIAGNOSTICS</h3>
      
      <StatBar label="CPU LOAD" value={cpuLoad} />
      <StatBar label="MEMORY ALLOC" value={memory} />
      <StatBar label="ORBITAL SYNC" value={orbitalSync} colorClass="bg-[#00ffcc]" />
      <StatBar label="STAR CORE TEMP" value={starCoreTemp} colorClass="bg-[#ff6644]" />
      <StatBar label="GRAVITY FIELD" value={gravityField} />

      <div className="mt-6 space-y-2 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
          <span className="opacity-80">SYSTEM STATUS:</span>
          <span className="text-[#00ffcc]">OPERATIONAL</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
          <span className="opacity-80">ASTEROID SCAN:</span>
          <span className="text-green-400">CLEAR</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
          <span className="opacity-80">BIOMETRICS:</span>
          <span>NOMINAL</span>
        </div>
      </div>
    </div>
  );
}

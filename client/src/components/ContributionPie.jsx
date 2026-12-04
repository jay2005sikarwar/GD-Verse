import { PieChart, Pie, Tooltip, Cell, ResponsiveContainer } from 'recharts';

const COLORS = [
  '#f59e0b', // Amber 500
  '#10b981', // Emerald 500
  '#3b82f6', // Blue 500
  '#f97316', // Orange 500
  '#8b5cf6', // Violet 500
  '#ec4899', // Pink 500
  '#14b8a6', // Teal 500
  '#eab308', // Yellow 500
];

export default function ContributionPie({ data = [] }) {
  const chartData = data.map((d, idx) => ({
    name: d.name,
    value: Math.max(0, d.speakingMs ?? d.speakingTime ?? d.value ?? 0),
    color: COLORS[idx % COLORS.length],
  }));

  const totalMs = chartData.reduce((sum, item) => sum + item.value, 0);
  const hasNonZero = totalMs > 0;
  const finalData = hasNonZero ? chartData : [{ name: 'No data yet', value: 1, color: '#e5e7eb' }];

  const formatDuration = (ms) => {
    const seconds = Math.round(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return minutes > 0 ? `${minutes}m ${remainingSeconds}s` : `${seconds}s`;
  };

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const item = payload[0].payload;
      if (item.name === 'No data yet') return null;

      const percent = totalMs > 0 ? Math.round((item.value / totalMs) * 100) : 0;

      return (
        <div className="bg-slate-900/95 backdrop-blur-md text-white px-3.5 py-2.5 rounded-xl shadow-xl border border-white/15 text-xs">
          <div className="flex items-center gap-2 font-bold mb-1">
            <span
              className="w-2.5 h-2.5 rounded-full shrink-0"
              style={{ backgroundColor: item.color }}
            />
            <span>{item.name}</span>
          </div>
          <div className="text-white/80 flex items-center justify-between gap-4">
            <span>{formatDuration(item.value)}</span>
            <span className="font-heading font-extrabold text-amber-400">{percent}%</span>
          </div>
        </div>
      );
    }
    return null;
  };

  const sortedActive = [...chartData]
    .filter((d) => d.value > 0)
    .sort((a, b) => b.value - a.value);

  return (
    <div className="w-full">
      {!hasNonZero && (
        <div className="rounded-xl bg-amber-500/10 border border-amber-500/20 px-3 py-2.5 text-center mb-3">
          <p className="text-xs text-amber-800 font-medium flex items-center justify-center gap-1.5">
            <i className="fa-regular fa-clock text-amber-600" />
            <span>Speaking time updates live once discussion begins.</span>
          </p>
        </div>
      )}

      {/* Donut Chart with Center Total */}
      <div className="relative h-52 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={finalData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={54}
              outerRadius={80}
              paddingAngle={hasNonZero && sortedActive.length > 1 ? 3 : 0}
              cornerRadius={6}
              stroke="none"
            >
              {finalData.map((entry, idx) => (
                <Cell
                  key={`cell-${idx}`}
                  fill={entry.color}
                  opacity={entry.name === 'No data yet' ? 0.55 : 1}
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>

        {/* Center Donut Callout */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
            Total Talk
          </span>
          <span className="font-heading text-base font-extrabold text-gray-900">
            {hasNonZero ? formatDuration(totalMs) : '0s'}
          </span>
        </div>
      </div>

      {/* Ranked Participant Breakdown Bars */}
      {hasNonZero && (
        <div className="mt-3 pt-3 border-t border-gray-100 space-y-2.5">
          {sortedActive.map((d) => {
            const percent = totalMs > 0 ? Math.round((d.value / totalMs) * 100) : 0;

            return (
              <div key={d.name} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: d.color }}
                    />
                    <span className="font-semibold text-gray-800 truncate">{d.name}</span>
                  </div>
                  <div className="text-gray-500 font-medium shrink-0 ml-2">
                    <span>{formatDuration(d.value)}</span>
                    <span className="font-heading font-bold text-gray-900 ml-1.5">
                      ({percent}%)
                    </span>
                  </div>
                </div>

                <div className="w-full h-1.5 rounded-full bg-gray-100 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${percent}%`, backgroundColor: d.color }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
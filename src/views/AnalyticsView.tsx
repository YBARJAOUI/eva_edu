import { Download } from 'lucide-react';

export default function AnalyticsView() {
  const handleExport = () => {
    alert('Exporting report as PDF...');
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <header className="flex items-end justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-secondary mb-2">Advanced Metrics</p>
          <h1 className="text-4xl font-display font-extrabold text-primary tracking-tight">Performance Analytics</h1>
        </div>
        <button 
          onClick={handleExport}
          className="flex items-center gap-2 px-4 py-2 bg-surface-lowest text-on-surface font-bold rounded-md cloud-shadow hover:bg-surface-low transition-colors"
        >
          <Download size={18} /> Export Report
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Trend Chart */}
        <div className="lg:col-span-2 bg-surface-lowest p-8 rounded-xl cloud-shadow">
          <h3 className="font-display font-bold text-xl text-on-surface mb-6">Performance Trend</h3>
          <div className="h-64 flex items-end gap-2">
            {[40, 55, 70, 65, 85, 82, 92].map((height, i) => (
              <div key={i} className="flex-1 flex flex-col justify-end group">
                <div 
                  className={`w-full rounded-t-md transition-all duration-500 ${i === 6 ? 'gradient-primary' : 'bg-surface-low group-hover:bg-primary/20'}`}
                  style={{ height: `${height}%` }}
                ></div>
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest px-2">
            <span>Sept</span><span>Oct</span><span>Nov</span><span>Dec</span><span>Jan</span><span>Feb</span><span>Today</span>
          </div>
        </div>

        {/* Radar Chart Placeholder */}
        <div className="bg-surface-lowest p-8 rounded-xl cloud-shadow flex flex-col">
          <h3 className="font-display font-bold text-xl text-on-surface mb-6">Skill Mastery</h3>
          <div className="flex-1 flex items-center justify-center relative">
            {/* Abstract representation of a radar chart */}
            <div className="w-48 h-48 rounded-full border-4 border-surface-low relative flex items-center justify-center">
              <div className="w-32 h-32 rounded-full border-2 border-surface-low"></div>
              <div className="w-16 h-16 rounded-full border border-surface-low"></div>
              {/* Polygon overlay */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
                <polygon points="50,10 85,35 75,80 25,80 15,35" fill="rgba(0, 35, 111, 0.1)" stroke="#00236f" strokeWidth="2" />
                <circle cx="50" cy="10" r="3" fill="#00236f" />
                <circle cx="85" cy="35" r="3" fill="#00236f" />
                <circle cx="75" cy="80" r="3" fill="#00236f" />
                <circle cx="25" cy="80" r="3" fill="#00236f" />
                <circle cx="15" cy="35" r="3" fill="#00236f" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Heatmap */}
      <div className="bg-surface-lowest p-8 rounded-xl cloud-shadow">
        <h3 className="font-display font-bold text-xl text-on-surface mb-6">Learning Gaps Heatmap</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {[
            { label: 'Correlation', score: 92, color: 'bg-primary text-white' },
            { label: 'Sample Sizing', score: 84, color: 'bg-primary/80 text-white' },
            { label: 'Ethics 101', score: 78, color: 'bg-secondary text-white' },
            { label: 'Distribution', score: 72, color: 'bg-secondary/80 text-white' },
            { label: 'Regression', score: 88, color: 'bg-primary/90 text-white' },
            { label: 'P-Value Logic', score: 45, color: 'bg-red-100 text-red-800 border border-red-200' },
            { label: 'Bias Ident.', score: 68, color: 'bg-secondary/60 text-white' },
            { label: 'Variable Ctrl', score: 76, color: 'bg-secondary/90 text-white' },
            { label: 'Qual Coding', score: 74, color: 'bg-secondary/70 text-white' },
            { label: 'Survey Design', score: 95, color: 'bg-primary text-white' },
            { label: 'Null Hypoth.', score: 58, color: 'bg-red-50 text-red-700 border border-red-100' },
            { label: 'Report Writing', score: 81, color: 'bg-primary/70 text-white' },
          ].map((item, i) => (
            <div key={i} className={`aspect-square rounded-lg p-4 flex flex-col justify-between ${item.color}`}>
              <span className="text-xs font-bold leading-tight">{item.label}</span>
              <span className="text-lg font-display font-black">{item.score}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

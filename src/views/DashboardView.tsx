import { BrainCircuit, TrendingUp, CheckCircle2, MoreVertical, ArrowRight, BookOpen } from 'lucide-react';
import { ViewState } from '../App';
import { evaluations } from '../data/mockData';

export default function DashboardView({ setCurrentView }: { setCurrentView: (v: ViewState) => void }) {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <header>
        <h1 className="text-4xl font-display font-extrabold text-on-surface tracking-tight">Command Center</h1>
        <p className="text-on-surface-variant mt-2 text-lg">Welcome back, Dr. Vance. Here's your class summary for Honors Algebra.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Stats Cards */}
        <div className="col-span-2 grid grid-cols-2 gap-6">
          <div className="bg-surface-lowest p-6 rounded-xl cloud-shadow">
            <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-4">Avg. Class Grade</p>
            <div className="flex items-end gap-3">
              <span className="text-5xl font-display font-black text-primary">84.2%</span>
              <span className="flex items-center text-secondary font-semibold text-sm mb-1">
                <TrendingUp size={16} className="mr-1" /> +3.1%
              </span>
            </div>
            <div className="mt-6 h-2 bg-surface-low rounded-full overflow-hidden">
              <div className="h-full gradient-primary w-[84.2%] rounded-full"></div>
            </div>
          </div>

          <div className="bg-surface-lowest p-6 rounded-xl cloud-shadow">
            <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-4">Completion Rate</p>
            <div className="flex items-center justify-between">
              <div>
                <span className="text-5xl font-display font-black text-on-surface">92%</span>
                <p className="text-sm text-on-surface-variant mt-1">42/45 Assignments</p>
              </div>
              <div className="w-16 h-16 rounded-full border-4 border-surface-low flex items-center justify-center">
                <CheckCircle2 className="text-secondary" size={32} />
              </div>
            </div>
          </div>
        </div>

        {/* AI Insights Panel */}
        <div className="col-span-1 glass-panel p-6 rounded-xl border border-white/40 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-tertiary/5 rounded-full blur-2xl -mr-10 -mt-10"></div>
          <div className="flex items-center gap-2 mb-6 relative z-10">
            <div className="w-8 h-8 rounded-md bg-tertiary/10 flex items-center justify-center text-tertiary">
              <BrainCircuit size={18} />
            </div>
            <h3 className="font-display font-bold text-lg text-on-surface">AI Insights</h3>
          </div>
          <div className="space-y-4 relative z-10">
            <div className="p-4 bg-surface-lowest/60 rounded-lg border-l-2 border-tertiary">
              <p className="text-sm font-bold text-on-surface mb-1">Learning Gap Detected</p>
              <p className="text-xs text-on-surface-variant leading-relaxed">65% of students struggling with <span className="font-bold text-tertiary">Algebra II basics</span>, specifically quadratic factoring.</p>
            </div>
            <button 
              onClick={() => setCurrentView('builder')}
              className="w-full py-2.5 text-xs font-bold text-tertiary hover:bg-tertiary/5 rounded-md transition-colors border border-tertiary/20 flex items-center justify-center gap-2"
            >
              GENERATE REMEDIATION PLAN <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Recent Evaluations */}
      <div className="bg-surface-lowest rounded-xl p-6 cloud-shadow">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-display font-bold text-xl text-on-surface">Recent Evaluations</h3>
          <button 
            onClick={() => setCurrentView('builder')}
            className="text-sm font-bold text-primary hover:underline"
          >
            View All
          </button>
        </div>
        <div className="space-y-2">
          {evaluations.map((evalItem) => (
            <div 
              key={evalItem.id} 
              onClick={() => setCurrentView('builder')}
              className="flex items-center justify-between p-4 rounded-lg hover:bg-surface-low transition-colors group cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-md bg-surface-low flex items-center justify-center text-primary group-hover:bg-surface-lowest cloud-shadow transition-all">
                  <BookOpen size={18} />
                </div>
                <div>
                  <p className="text-sm font-bold text-on-surface">{evalItem.title}</p>
                  <p className="text-xs text-on-surface-variant">{evalItem.time}</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold tracking-widest ${evalItem.color}`}>
                  {evalItem.status}
                </span>
                <button 
                  className="text-on-surface-variant hover:text-primary"
                  onClick={(e) => {
                    e.stopPropagation();
                    alert(`Options for ${evalItem.title}`);
                  }}
                >
                  <MoreVertical size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

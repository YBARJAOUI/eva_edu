import { CheckCircle2, TrendingUp, BrainCircuit, ChevronDown } from 'lucide-react';
import { students } from '../data/mockData';

export default function StudentView({ studentId, setStudentId }: { studentId: string, setStudentId: (id: string) => void }) {
  const student = students.find(s => s.id === studentId) || students[0];

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex justify-end mb-4">
        <div className="relative inline-block">
          <select 
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            className="appearance-none bg-surface-lowest border border-surface-low rounded-md py-2 pl-4 pr-10 text-sm font-bold text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20 cloud-shadow cursor-pointer"
          >
            {students.map(s => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none" size={16} />
        </div>
      </div>

      <header className="flex items-center gap-8">
        <div className="relative">
          <div className="absolute -inset-2 bg-gradient-to-tr from-primary to-secondary rounded-full blur-md opacity-30"></div>
          <img 
            src={student.avatar} 
            alt={student.name} 
            className="relative w-32 h-32 rounded-full object-cover border-4 border-surface-lowest cloud-shadow"
          />
        </div>
        <div>
          <p className="text-xs font-bold tracking-widest text-primary uppercase mb-2">{student.grade} • {student.course}</p>
          <h1 className="text-5xl font-display font-extrabold text-on-surface tracking-tight">{student.name}</h1>
          <div className="flex gap-3 mt-4">
            <span className="px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-xs font-bold flex items-center gap-1">
              <CheckCircle2 size={14} /> {student.percentile} Percentile
            </span>
            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-bold flex items-center gap-1">
              <TrendingUp size={14} /> Improved {student.improvement}
            </span>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-surface-lowest p-8 rounded-xl cloud-shadow">
          <h3 className="font-display font-bold text-xl text-on-surface mb-8">Competency Matrix</h3>
          <div className="space-y-6">
            {student.competencies.map((comp, i) => (
              <div key={i}>
                <div className="flex justify-between text-sm font-bold mb-2">
                  <span className="text-on-surface">{comp.label}</span>
                  <span className={comp.score < 70 ? 'text-amber-600' : 'text-secondary'}>{comp.score}%</span>
                </div>
                <div className="h-2 w-full bg-surface-low rounded-full overflow-hidden">
                  <div className={`h-full ${comp.score < 70 ? 'bg-amber-500' : 'gradient-primary'}`} style={{ width: `${comp.score}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel p-8 rounded-xl border border-white/50 cloud-shadow relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-tertiary/5 rounded-full blur-2xl -mr-10 -mt-10"></div>
          <div className="flex items-center gap-3 mb-6 relative z-10">
            <div className="w-10 h-10 bg-tertiary/10 rounded-lg flex items-center justify-center text-tertiary">
              <BrainCircuit size={20} />
            </div>
            <div>
              <h3 className="font-display font-bold text-lg text-on-surface">AI Recommendations</h3>
              <p className="text-xs text-on-surface-variant">Personalized insights</p>
            </div>
          </div>
          <ul className="space-y-4 relative z-10">
            {student.recommendations.map((rec, i) => (
              <li key={i} className="p-4 bg-tertiary/5 rounded-lg border-l-2 border-tertiary">
                <p className="text-sm font-medium text-on-surface leading-relaxed">
                  {rec}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

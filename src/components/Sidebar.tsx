import { LayoutDashboard, Users, BookOpen, BarChart3, BrainCircuit, Settings, Plus, GraduationCap } from 'lucide-react';
import { ViewState } from '../App';

interface SidebarProps {
  currentView: ViewState;
  setCurrentView: (view: ViewState) => void;
}

export default function Sidebar({ currentView, setCurrentView }: SidebarProps) {
  const navItems = [
    { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
    { id: 'classes', label: 'Class Management', icon: GraduationCap },
    { id: 'student', label: 'Student Roster', icon: Users },
    { id: 'builder', label: 'Assessment Bank', icon: BookOpen },
    { id: 'analytics', label: 'Class Analytics', icon: BarChart3 },
  ] as const;

  return (
    <aside className="w-64 bg-surface-low h-full flex flex-col border-r border-surface-low">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center text-white font-display font-bold">
          SE
        </div>
        <span className="font-display font-extrabold text-primary text-xl tracking-tight">SmartEval AI</span>
      </div>

      <div className="px-4 mb-6">
        <button 
          onClick={() => setCurrentView('builder')}
          className="w-full gradient-primary text-white rounded-md py-2.5 flex items-center justify-center gap-2 font-semibold text-sm hover:opacity-90 transition-opacity cloud-shadow"
        >
          <Plus size={18} />
          Create Evaluation
        </button>
      </div>

      <nav className="flex-1 px-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentView(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-all ${
                isActive 
                  ? 'bg-surface-lowest text-primary cloud-shadow' 
                  : 'text-on-surface-variant hover:bg-surface-lowest/50'
              }`}
            >
              <Icon size={18} className={isActive ? 'text-primary' : 'text-on-surface-variant'} />
              {item.label}
            </button>
          );
        })}
        
        <div className="pt-4 mt-4 border-t border-outline-variant/20">
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium text-on-surface-variant hover:bg-surface-lowest/50 transition-all">
            <BrainCircuit size={18} />
            AI Insights
          </button>
          <button 
            onClick={() => setCurrentView('settings')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-all ${
              currentView === 'settings'
                ? 'bg-surface-lowest text-primary cloud-shadow' 
                : 'text-on-surface-variant hover:bg-surface-lowest/50'
            }`}
          >
            <Settings size={18} className={currentView === 'settings' ? 'text-primary' : 'text-on-surface-variant'} />
            Settings
          </button>
        </div>
      </nav>

      <div className="p-4 mt-auto">
        <div 
          onClick={() => setCurrentView('profile')}
          className={`flex items-center gap-3 px-3 py-2 rounded-md cursor-pointer transition-all ${
            currentView === 'profile' ? 'bg-surface-lowest cloud-shadow' : 'hover:bg-surface-lowest/50'
          }`}
        >
          <img 
            src="https://picsum.photos/seed/teacher1/100/100" 
            alt="Dr. Julian Vance" 
            className="w-10 h-10 rounded-full object-cover border-2 border-surface-lowest"
          />
          <div>
            <p className={`text-sm font-bold ${currentView === 'profile' ? 'text-primary' : 'text-on-surface'}`}>Dr. Julian Vance</p>
            <p className="text-xs text-on-surface-variant">Lead Educator</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

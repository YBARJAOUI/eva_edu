import { Search, Bell, UserCircle } from 'lucide-react';
import { ViewState } from '../App';

export default function Topbar({ setCurrentView }: { setCurrentView: (v: ViewState) => void }) {
  return (
    <header className="h-16 bg-surface/80 backdrop-blur-md sticky top-0 z-50 flex items-center justify-between px-8 border-b border-surface-low">
      <div className="flex-1 max-w-xl">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" size={18} />
          <input 
            type="text" 
            placeholder="Search evaluations, students, or insights..." 
            className="w-full bg-surface-low border-none rounded-md pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all text-on-surface placeholder:text-on-surface-variant"
          />
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button className="p-2 text-on-surface-variant hover:bg-surface-low rounded-full transition-colors relative">
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-tertiary rounded-full"></span>
        </button>
        <button 
          onClick={() => setCurrentView('profile')}
          className="p-2 text-on-surface-variant hover:bg-surface-low rounded-full transition-colors"
        >
          <UserCircle size={24} />
        </button>
      </div>
    </header>
  );
}

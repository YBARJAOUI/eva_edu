import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import DashboardView from './views/DashboardView';
import AnalyticsView from './views/AnalyticsView';
import StudentView from './views/StudentView';
import BuilderView from './views/BuilderView';
import SettingsView from './views/SettingsView';
import ProfileView from './views/ProfileView';
import ClassManagerView from './views/ClassManagerView';

export type ViewState = 'dashboard' | 'analytics' | 'student' | 'builder' | 'settings' | 'profile' | 'classes';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>('dashboard');
  const [selectedStudentId, setSelectedStudentId] = useState<string>('s1');

  return (
    <div className="flex h-screen overflow-hidden bg-surface">
      <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        <Topbar setCurrentView={setCurrentView} />
        <main className="flex-1 overflow-y-auto">
          {currentView === 'dashboard' && <DashboardView setCurrentView={setCurrentView} />}
          {currentView === 'analytics' && <AnalyticsView />}
          {currentView === 'student' && <StudentView studentId={selectedStudentId} setStudentId={setSelectedStudentId} />}
          {currentView === 'builder' && <BuilderView />}
          {currentView === 'classes' && <ClassManagerView />}
          {currentView === 'settings' && <SettingsView />}
          {currentView === 'profile' && <ProfileView />}
        </main>
      </div>
    </div>
  );
}

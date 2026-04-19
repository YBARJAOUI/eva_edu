import { Bell, Shield, Link as LinkIcon, Save } from 'lucide-react';

export default function SettingsView() {
  return (
    <div className="p-8 max-w-4xl mx-auto space-y-8">
      <header>
        <h1 className="text-4xl font-display font-extrabold text-on-surface tracking-tight">Settings</h1>
        <p className="text-on-surface-variant mt-2 text-lg">Manage your account preferences and integrations.</p>
      </header>

      <div className="space-y-6">
        {/* Profile Settings */}
        <section className="bg-surface-lowest p-6 rounded-xl cloud-shadow">
          <div className="flex items-center gap-3 mb-6">
            <Shield className="text-primary" size={24} />
            <h2 className="text-xl font-display font-bold text-on-surface">Security & Privacy</h2>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-on-surface-variant mb-1">Email Address</label>
              <input type="email" defaultValue="dr.vance@smarteval.edu" className="w-full bg-surface-low border-none rounded-md px-4 py-2 text-sm focus:ring-2 focus:ring-primary/20 outline-none text-on-surface" />
            </div>
            <div>
              <label className="block text-sm font-bold text-on-surface-variant mb-1">Password</label>
              <input type="password" defaultValue="********" className="w-full bg-surface-low border-none rounded-md px-4 py-2 text-sm focus:ring-2 focus:ring-primary/20 outline-none text-on-surface" />
            </div>
            <button className="text-sm font-bold text-primary hover:underline">Change Password</button>
          </div>
        </section>

        {/* Notifications */}
        <section className="bg-surface-lowest p-6 rounded-xl cloud-shadow">
          <div className="flex items-center gap-3 mb-6">
            <Bell className="text-primary" size={24} />
            <h2 className="text-xl font-display font-bold text-on-surface">Notifications</h2>
          </div>
          <div className="space-y-4">
            {['Email alerts for new AI insights', 'Weekly class performance summary', 'Student submission notifications'].map((item, i) => (
              <label key={i} className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" defaultChecked={i !== 2} className="w-4 h-4 text-primary bg-surface-low border-none rounded focus:ring-primary/20" />
                <span className="text-sm text-on-surface">{item}</span>
              </label>
            ))}
          </div>
        </section>

        {/* Integrations */}
        <section className="bg-surface-lowest p-6 rounded-xl cloud-shadow">
          <div className="flex items-center gap-3 mb-6">
            <LinkIcon className="text-primary" size={24} />
            <h2 className="text-xl font-display font-bold text-on-surface">LMS Integrations</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 border border-surface-low rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-surface-low rounded-md flex items-center justify-center font-bold text-primary">GC</div>
                <div>
                  <p className="text-sm font-bold text-on-surface">Google Classroom</p>
                  <p className="text-xs text-on-surface-variant">Connected as dr.vance@smarteval.edu</p>
                </div>
              </div>
              <button className="px-3 py-1.5 text-xs font-bold text-red-600 bg-red-50 hover:bg-red-100 rounded-md transition-colors">Disconnect</button>
            </div>
            <div className="flex items-center justify-between p-4 border border-surface-low rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-surface-low rounded-md flex items-center justify-center font-bold text-primary">CV</div>
                <div>
                  <p className="text-sm font-bold text-on-surface">Canvas LMS</p>
                  <p className="text-xs text-on-surface-variant">Not connected</p>
                </div>
              </div>
              <button className="px-3 py-1.5 text-xs font-bold text-primary bg-primary/10 hover:bg-primary/20 rounded-md transition-colors">Connect</button>
            </div>
          </div>
        </section>
      </div>

      <div className="flex justify-end">
        <button 
          onClick={() => alert('Settings saved successfully!')}
          className="flex items-center gap-2 px-6 py-2.5 gradient-primary text-white font-bold text-sm rounded-md cloud-shadow hover:opacity-90 transition-opacity"
        >
          <Save size={16} /> Save Changes
        </button>
      </div>
    </div>
  );
}

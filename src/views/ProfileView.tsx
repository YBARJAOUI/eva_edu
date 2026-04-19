import { Mail, BookOpen, Users, Award, Edit3 } from 'lucide-react';

export default function ProfileView() {
  return (
    <div className="p-8 max-w-5xl mx-auto space-y-8">
      {/* Profile Header */}
      <div className="bg-surface-lowest rounded-xl cloud-shadow overflow-hidden">
        <div className="h-32 gradient-primary w-full"></div>
        <div className="px-8 pb-8 relative">
          <div className="flex justify-between items-end -mt-12 mb-6">
            <img 
              src="https://picsum.photos/seed/teacher1/150/150" 
              alt="Dr. Julian Vance" 
              className="w-24 h-24 rounded-full border-4 border-surface-lowest cloud-shadow object-cover bg-white"
            />
            <button className="flex items-center gap-2 px-4 py-2 bg-surface-low text-on-surface font-bold text-sm rounded-md hover:bg-surface-low/80 transition-colors">
              <Edit3 size={16} /> Edit Profile
            </button>
          </div>
          
          <div>
            <h1 className="text-3xl font-display font-extrabold text-on-surface">Dr. Julian Vance</h1>
            <p className="text-primary font-bold mt-1">Lead Educator & Science Department Head</p>
            <div className="flex items-center gap-4 mt-4 text-sm text-on-surface-variant">
              <span className="flex items-center gap-1"><Mail size={16} /> dr.vance@smarteval.edu</span>
              <span className="flex items-center gap-1"><BookOpen size={16} /> Biology & Chemistry</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Stats */}
        <div className="bg-surface-lowest p-6 rounded-xl cloud-shadow flex items-center gap-4">
          <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center">
            <Users size={24} />
          </div>
          <div>
            <p className="text-2xl font-display font-black text-on-surface">142</p>
            <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Total Students</p>
          </div>
        </div>
        <div className="bg-surface-lowest p-6 rounded-xl cloud-shadow flex items-center gap-4">
          <div className="w-12 h-12 bg-secondary/10 text-secondary rounded-full flex items-center justify-center">
            <BookOpen size={24} />
          </div>
          <div>
            <p className="text-2xl font-display font-black text-on-surface">5</p>
            <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Active Classes</p>
          </div>
        </div>
        <div className="bg-surface-lowest p-6 rounded-xl cloud-shadow flex items-center gap-4">
          <div className="w-12 h-12 bg-tertiary/10 text-tertiary rounded-full flex items-center justify-center">
            <Award size={24} />
          </div>
          <div>
            <p className="text-2xl font-display font-black text-on-surface">28</p>
            <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Evaluations Created</p>
          </div>
        </div>
      </div>

      {/* Bio & Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-surface-lowest p-8 rounded-xl cloud-shadow">
          <h3 className="font-display font-bold text-xl text-on-surface mb-4">About</h3>
          <p className="text-on-surface-variant leading-relaxed text-sm">
            Passionate science educator with over 10 years of experience in high school biology and chemistry. 
            Dedicated to integrating technology and AI to provide personalized learning experiences for all students. 
            Currently focusing on developing adaptive assessments that identify learning gaps in real-time.
          </p>
        </div>
        
        <div className="bg-surface-lowest p-8 rounded-xl cloud-shadow">
          <h3 className="font-display font-bold text-xl text-on-surface mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {[
              { action: 'Published', target: 'Cellular Respiration Quiz', time: '2 hours ago' },
              { action: 'Reviewed', target: 'AP Bio Lab Reports', time: 'Yesterday' },
              { action: 'Created', target: 'Chemistry Midterm Draft', time: '3 days ago' },
            ].map((activity, i) => (
              <div key={i} className="flex gap-3">
                <div className="mt-1 w-2 h-2 rounded-full bg-primary"></div>
                <div>
                  <p className="text-sm text-on-surface"><span className="font-bold">{activity.action}</span> {activity.target}</p>
                  <p className="text-xs text-on-surface-variant">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

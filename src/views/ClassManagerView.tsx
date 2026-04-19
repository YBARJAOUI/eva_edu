import { useState, FormEvent } from 'react';
import { Plus, Users, BookOpen, GraduationCap, Mail, Trash2, Search } from 'lucide-react';

type ClassItem = {
  id: string;
  name: string;
  grade: string;
  studentCount: number;
};

type StudentItem = {
  id: string;
  name: string;
  email: string;
  status: 'Active' | 'Pending';
};

export default function ClassManagerView() {
  const [classes, setClasses] = useState<ClassItem[]>([
    { id: 'c1', name: 'AP Biology', grade: 'Grade 11', studentCount: 24 },
    { id: 'c2', name: 'Honors Algebra II', grade: 'Grade 10', studentCount: 28 },
    { id: 'c3', name: 'Intro to Chemistry', grade: 'Grade 10', studentCount: 31 },
  ]);

  const [students, setStudents] = useState<StudentItem[]>([
    { id: 's1', name: 'Eleanor Vance', email: 'eleanor.v@student.edu', status: 'Active' },
    { id: 's2', name: 'Marcus Johnson', email: 'marcus.j@student.edu', status: 'Active' },
    { id: 's3', name: 'Sophia Chen', email: 'sophia.c@student.edu', status: 'Active' },
    { id: 's4', name: 'Jackson Smith', email: 'jackson.s@student.edu', status: 'Pending' },
  ]);

  const [selectedClassId, setSelectedClassId] = useState<string>('c1');
  
  // Form states
  const [showAddClass, setShowAddClass] = useState(false);
  const [newClassName, setNewClassName] = useState('');
  const [newClassGrade, setNewClassGrade] = useState('');

  const [showAddStudent, setShowAddStudent] = useState(false);
  const [newStudentName, setNewStudentName] = useState('');
  const [newStudentEmail, setNewStudentEmail] = useState('');

  const handleAddClass = (e: FormEvent) => {
    e.preventDefault();
    if (!newClassName || !newClassGrade) return;
    
    const newClass: ClassItem = {
      id: `c${Date.now()}`,
      name: newClassName,
      grade: newClassGrade,
      studentCount: 0
    };
    
    setClasses([...classes, newClass]);
    setNewClassName('');
    setNewClassGrade('');
    setShowAddClass(false);
    setSelectedClassId(newClass.id);
  };

  const handleAddStudent = (e: FormEvent) => {
    e.preventDefault();
    if (!newStudentName || !newStudentEmail) return;

    const newStudent: StudentItem = {
      id: `s${Date.now()}`,
      name: newStudentName,
      email: newStudentEmail,
      status: 'Active'
    };

    setStudents([...students, newStudent]);
    
    // Update student count for selected class
    setClasses(classes.map(c => 
      c.id === selectedClassId ? { ...c, studentCount: c.studentCount + 1 } : c
    ));

    setNewStudentName('');
    setNewStudentEmail('');
    setShowAddStudent(false);
  };

  const removeStudent = (id: string) => {
    setStudents(students.filter(s => s.id !== id));
    setClasses(classes.map(c => 
      c.id === selectedClassId ? { ...c, studentCount: Math.max(0, c.studentCount - 1) } : c
    ));
  };

  const selectedClass = classes.find(c => c.id === selectedClassId);

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <header>
        <h1 className="text-4xl font-display font-extrabold text-on-surface tracking-tight">Class Management</h1>
        <p className="text-on-surface-variant mt-2 text-lg">Organize your classes, add students, and manage rosters.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Classes List */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-surface-lowest rounded-xl cloud-shadow overflow-hidden flex flex-col h-[600px]">
            <div className="p-6 border-b border-surface-low flex items-center justify-between bg-surface-lowest/50">
              <h2 className="font-display font-bold text-lg text-on-surface flex items-center gap-2">
                <BookOpen size={20} className="text-primary" />
                Your Classes
              </h2>
              <button 
                onClick={() => setShowAddClass(!showAddClass)}
                className="w-8 h-8 rounded-md bg-primary/10 text-primary flex items-center justify-center hover:bg-primary/20 transition-colors"
              >
                <Plus size={18} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {showAddClass && (
                <form onSubmit={handleAddClass} className="p-4 bg-surface-low rounded-lg border border-primary/20 space-y-3 mb-4">
                  <input 
                    type="text" 
                    placeholder="Class Name (e.g. Physics 101)" 
                    value={newClassName}
                    onChange={(e) => setNewClassName(e.target.value)}
                    className="w-full bg-surface-lowest border-none rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-primary/20 outline-none"
                    autoFocus
                  />
                  <input 
                    type="text" 
                    placeholder="Grade Level (e.g. Grade 10)" 
                    value={newClassGrade}
                    onChange={(e) => setNewClassGrade(e.target.value)}
                    className="w-full bg-surface-lowest border-none rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-primary/20 outline-none"
                  />
                  <div className="flex gap-2 pt-2">
                    <button type="submit" className="flex-1 py-1.5 gradient-primary text-white text-xs font-bold rounded-md">Save</button>
                    <button type="button" onClick={() => setShowAddClass(false)} className="flex-1 py-1.5 bg-surface-lowest text-on-surface-variant text-xs font-bold rounded-md">Cancel</button>
                  </div>
                </form>
              )}

              {classes.map(cls => (
                <div 
                  key={cls.id}
                  onClick={() => setSelectedClassId(cls.id)}
                  className={`p-4 rounded-lg cursor-pointer transition-all border ${
                    selectedClassId === cls.id 
                      ? 'bg-primary/5 border-primary/30 shadow-sm' 
                      : 'bg-surface-lowest border-transparent hover:border-surface-low hover:bg-surface-low/50'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className={`font-bold ${selectedClassId === cls.id ? 'text-primary' : 'text-on-surface'}`}>{cls.name}</h3>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant bg-surface-low px-2 py-0.5 rounded">{cls.grade}</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-on-surface-variant font-medium">
                    <Users size={14} />
                    {cls.studentCount} Students
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Students List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-surface-lowest rounded-xl cloud-shadow overflow-hidden flex flex-col h-[600px]">
            <div className="p-6 border-b border-surface-low flex items-center justify-between bg-surface-lowest/50">
              <div>
                <h2 className="font-display font-bold text-lg text-on-surface flex items-center gap-2">
                  <GraduationCap size={20} className="text-secondary" />
                  {selectedClass?.name || 'Select a Class'} Roster
                </h2>
                <p className="text-xs text-on-surface-variant mt-1">Manage students enrolled in this class</p>
              </div>
              <button 
                onClick={() => setShowAddStudent(!showAddStudent)}
                disabled={!selectedClass}
                className="px-4 py-2 gradient-primary text-white text-sm font-bold rounded-md flex items-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed cloud-shadow"
              >
                <Plus size={16} /> Add Student
              </button>
            </div>

            <div className="p-4 border-b border-surface-low bg-surface-lowest">
              <div className="relative max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" size={16} />
                <input 
                  type="text" 
                  placeholder="Search students by name or email..." 
                  className="w-full bg-surface-low border-none rounded-md pl-9 pr-4 py-2 text-sm focus:ring-2 focus:ring-primary/20 outline-none text-on-surface"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-0">
              {showAddStudent && (
                <div className="p-6 bg-surface-low/50 border-b border-surface-low">
                  <form onSubmit={handleAddStudent} className="flex items-end gap-4 max-w-2xl">
                    <div className="flex-1">
                      <label className="block text-xs font-bold text-on-surface-variant mb-1 uppercase tracking-widest">Full Name</label>
                      <input 
                        type="text" 
                        required
                        value={newStudentName}
                        onChange={(e) => setNewStudentName(e.target.value)}
                        className="w-full bg-surface-lowest border-none rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-primary/20 outline-none"
                        placeholder="Jane Doe"
                      />
                    </div>
                    <div className="flex-1">
                      <label className="block text-xs font-bold text-on-surface-variant mb-1 uppercase tracking-widest">Email Address</label>
                      <input 
                        type="email" 
                        required
                        value={newStudentEmail}
                        onChange={(e) => setNewStudentEmail(e.target.value)}
                        className="w-full bg-surface-lowest border-none rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-primary/20 outline-none"
                        placeholder="jane@student.edu"
                      />
                    </div>
                    <div className="flex gap-2">
                      <button type="submit" className="px-4 py-2 gradient-primary text-white text-sm font-bold rounded-md">Add</button>
                      <button type="button" onClick={() => setShowAddStudent(false)} className="px-4 py-2 bg-surface-lowest text-on-surface-variant text-sm font-bold rounded-md border border-surface-low">Cancel</button>
                    </div>
                  </form>
                </div>
              )}

              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-lowest border-b border-surface-low text-xs uppercase tracking-widest text-on-surface-variant">
                    <th className="px-6 py-4 font-bold">Student Name</th>
                    <th className="px-6 py-4 font-bold">Contact</th>
                    <th className="px-6 py-4 font-bold">Status</th>
                    <th className="px-6 py-4 font-bold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {students.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="px-6 py-12 text-center text-on-surface-variant text-sm">
                        No students found in this class.
                      </td>
                    </tr>
                  ) : (
                    students.map((student) => (
                      <tr key={student.id} className="border-b border-surface-low hover:bg-surface-low/30 transition-colors group">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs">
                              {student.name.split(' ').map(n => n[0]).join('')}
                            </div>
                            <span className="font-bold text-sm text-on-surface">{student.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2 text-sm text-on-surface-variant">
                            <Mail size={14} />
                            {student.email}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold tracking-widest uppercase ${
                            student.status === 'Active' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                          }`}>
                            {student.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button 
                            onClick={() => removeStudent(student.id)}
                            className="p-2 text-on-surface-variant hover:text-red-500 hover:bg-red-50 rounded-md transition-colors opacity-0 group-hover:opacity-100"
                            title="Remove Student"
                          >
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

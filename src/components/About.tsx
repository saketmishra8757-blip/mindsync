import { Users } from 'lucide-react';

export default function About() {
  const TEAM = [
    { name: 'Saket Mishra', role: 'Team Leader & Project Designer', avatar: 'SM' },
    { name: 'Ujala Kumari', role: 'UI/UX Designer', avatar: 'UK' },
    { name: 'Shruti Kumari', role: 'Frontend Developer', avatar: 'SK' },
    { name: 'Priti Kumari', role: 'Research & Content Designer', avatar: 'PK' },
    { name: 'Shyam Sundar Mishra', role: 'Backend Logic & Support', avatar: 'SS' },
  ];

  return (
    <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-white/40 dark:border-slate-700 p-8 rounded-3xl shadow-xl mt-8 mb-12">
      <div className="flex items-center gap-3 mb-8 justify-center">
        <Users className="w-6 h-6 text-violet-500" />
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">About Our Team</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {TEAM.map((member) => (
          <div 
            key={member.name}
            className="flex items-center gap-4 p-4 rounded-2xl bg-white/50 dark:bg-slate-900/50 border border-slate-200/50 dark:border-slate-700/50 hover:bg-white dark:hover:bg-slate-800 transition-colors shadow-sm"
          >
            <div className="w-12 h-12 rounded-full bg-violet-100 dark:bg-violet-900/50 text-violet-600 dark:text-violet-400 flex items-center justify-center font-bold text-lg flex-shrink-0">
              {member.avatar}
            </div>
            <div>
              <h3 className="font-semibold text-slate-800 dark:text-slate-200">{member.name}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">{member.role}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

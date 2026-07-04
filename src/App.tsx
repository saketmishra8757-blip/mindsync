import { useState, useEffect } from 'react';
import { Moon, Sun, AlertTriangle, LayoutDashboard, Timer, ListTodo, BarChart2, Users, Brain, Menu, X } from 'lucide-react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Task, DailyData, Mood } from './types';
import PomodoroTimer from './components/PomodoroTimer';
import StudyTracker from './components/StudyTracker';
import MoodEnergy from './components/MoodEnergy';
import Analytics from './components/Analytics';
import About from './components/About';
import { cn } from './lib/utils';

export default function App() {
  const [isDarkMode, setIsDarkMode] = useLocalStorage('theme', false);
  const [tasks, setTasks] = useLocalStorage<Task[]>('tasks', []);
  const [history, setHistory] = useLocalStorage<Record<string, DailyData>>('history', {});
  const [activeTab, setActiveTab] = useState('dashboard');
  
  const todayDateStr = new Date().toISOString().split('T')[0];
  
  const todayData = history[todayDateStr] || {
    date: todayDateStr,
    moods: [],
    studyTimeMinutes: 0,
    energyLevel: 50,
  };

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const updateToday = (updates: Partial<DailyData>) => {
    setHistory(prev => ({
      ...prev,
      [todayDateStr]: {
        ...todayData,
        ...updates
      }
    }));
  };

  const handleSessionComplete = (minutes: number) => {
    updateToday({ studyTimeMinutes: todayData.studyTimeMinutes + minutes });
  };

  const handleAddMood = (mood: Mood) => {
    updateToday({ moods: [...todayData.moods, mood] });
  };

  const handleSetEnergy = (level: number) => {
    updateToday({ energyLevel: level });
  };

  // Burnout Detection Logic
  const negativeMoodsCount = todayData.moods.filter(m => m === 'Stressed' || m === 'Exhausted').length;
  const isBurnoutRisk = negativeMoodsCount >= 2 || todayData.studyTimeMinutes > 300; // 5 hours

  const TABS = [
    { id: 'dashboard', label: 'Overview', icon: LayoutDashboard, color: 'text-fuchsia-500' },
    { id: 'timer', label: 'Focus Timer', icon: Timer, color: 'text-rose-500' },
    { id: 'tasks', label: 'Tasks', icon: ListTodo, color: 'text-emerald-500' },
    { id: 'analytics', label: 'Analytics', icon: BarChart2, color: 'text-cyan-500' },
    { id: 'team', label: 'Team', icon: Users, color: 'text-violet-500' },
  ];

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300 overflow-hidden">
      {/* Background decoration */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-fuchsia-400/20 dark:bg-fuchsia-900/20 blur-[120px]" />
        <div className="absolute top-[20%] -right-[10%] w-[40%] h-[60%] rounded-full bg-cyan-400/20 dark:bg-cyan-900/20 blur-[120px]" />
        <div className="absolute -bottom-[20%] right-[10%] w-[40%] h-[40%] rounded-full bg-emerald-400/20 dark:bg-emerald-900/20 blur-[120px]" />
      </div>

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border-r border-slate-200/50 dark:border-slate-800/50">
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-fuchsia-500 to-cyan-600 flex items-center justify-center shadow-lg shadow-fuchsia-500/20 shrink-0">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-fuchsia-600 to-cyan-600 dark:from-fuchsia-400 dark:to-cyan-400">
            MindSync
          </h1>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto custom-scrollbar">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium",
                  isActive 
                    ? `bg-white dark:bg-slate-800 shadow-sm border border-slate-200/50 dark:border-slate-700/50 ${tab.color}`
                    : "text-slate-600 dark:text-slate-400 hover:bg-white/50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-200"
                )}
              >
                <Icon className={cn("w-5 h-5", isActive ? tab.color : "opacity-70")} />
                {tab.label}
              </button>
            )
          })}
        </nav>

        <div className="p-4 border-t border-slate-200/50 dark:border-slate-800/50">
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="w-full flex items-center justify-center gap-2 p-3 rounded-xl bg-white dark:bg-slate-800 shadow-sm border border-slate-200/50 dark:border-slate-700/50 hover:scale-[1.02] transition-transform"
          >
            {isDarkMode ? <Sun className="w-5 h-5 text-amber-500" /> : <Moon className="w-5 h-5 text-indigo-500" />}
            <span className="font-medium text-sm text-slate-700 dark:text-slate-300">{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
        {/* Mobile Header */}
        <header className="md:hidden flex items-center justify-between p-4 bg-white/70 dark:bg-slate-900/70 backdrop-blur-md border-b border-slate-200/50 dark:border-slate-800/50 z-10">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-fuchsia-500 to-cyan-600 flex items-center justify-center shrink-0">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-fuchsia-600 to-cyan-600 dark:from-fuchsia-400 dark:to-cyan-400">
              MindSync
            </h1>
          </div>
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800"
          >
            {isDarkMode ? <Sun className="w-5 h-5 text-amber-500" /> : <Moon className="w-5 h-5 text-indigo-500" />}
          </button>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar pb-24 md:pb-8">
          <div className="max-w-5xl mx-auto space-y-6">
            
            {/* Global Burnout Warning */}
            {isBurnoutRisk && (
              <div className="p-4 bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/30 rounded-2xl flex items-center gap-4 animate-in slide-in-from-top-4 fade-in duration-500 shadow-sm">
                <div className="bg-rose-100 dark:bg-rose-500/20 p-2 rounded-full shrink-0">
                  <AlertTriangle className="w-6 h-6 text-rose-600 dark:text-rose-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-rose-800 dark:text-rose-300">Burnout Warning</h3>
                  <p className="text-sm text-rose-600 dark:text-rose-400">
                    ⚠ You may be at risk of burnout. Take a short break, step away from the screen, and recharge.
                  </p>
                </div>
              </div>
            )}

            {/* Tab Views */}
            {activeTab === 'dashboard' && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <header className="mb-6">
                  <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Welcome Back</h2>
                  <p className="text-slate-500 dark:text-slate-400 mt-1">Here's your productivity overview for today.</p>
                </header>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-white/40 dark:border-slate-700 p-8 rounded-3xl shadow-xl flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider">Today's Focus</p>
                      <div className="text-5xl font-bold text-slate-800 dark:text-slate-100 mt-3">
                        {Math.floor(todayData.studyTimeMinutes / 60)}h {todayData.studyTimeMinutes % 60}m
                      </div>
                      <p className="text-sm text-fuchsia-500 dark:text-fuchsia-400 mt-3 font-medium">
                        {todayData.studyTimeMinutes > 0 ? "Great progress today!" : "Ready to start?"}
                      </p>
                    </div>
                    <div className="w-28 h-28 rounded-full border-4 border-slate-100 dark:border-slate-700 flex items-center justify-center relative shrink-0">
                      <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 36 36">
                        <path
                          className="text-fuchsia-500 dark:text-fuchsia-400 transition-all duration-1000"
                          strokeDasharray={`${Math.min((todayData.studyTimeMinutes / 300) * 100, 100)}, 100`}
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3.5"
                        />
                      </svg>
                    </div>
                  </div>
                  
                  <MoodEnergy 
                    moods={todayData.moods} 
                    onAddMood={handleAddMood}
                    energyLevel={todayData.energyLevel}
                    setEnergyLevel={handleSetEnergy}
                  />
                </div>
              </div>
            )}

            {activeTab === 'timer' && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-lg mx-auto md:mt-12">
                <header className="mb-8 text-center">
                  <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Focus Timer</h2>
                  <p className="text-slate-500 dark:text-slate-400 mt-2">Pace your work with the Pomodoro technique.</p>
                </header>
                <PomodoroTimer onSessionComplete={handleSessionComplete} />
              </div>
            )}

            {activeTab === 'tasks' && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-2xl mx-auto md:mt-8">
                <header className="mb-8 text-center">
                  <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Tasks</h2>
                  <p className="text-slate-500 dark:text-slate-400 mt-2">Manage your daily study goals.</p>
                </header>
                <StudyTracker tasks={tasks} setTasks={setTasks} />
              </div>
            )}

            {activeTab === 'analytics' && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-3xl mx-auto md:mt-8">
                <header className="mb-8 text-center">
                  <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Analytics</h2>
                  <p className="text-slate-500 dark:text-slate-400 mt-2">Track your weekly study consistency.</p>
                </header>
                <div className="h-[400px]">
                  <Analytics history={history} />
                </div>
              </div>
            )}

            {activeTab === 'team' && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 md:mt-8">
                <About />
              </div>
            )}

          </div>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-t border-slate-200/50 dark:border-slate-800/50 px-4 py-2 pb-4 z-50">
        <ul className="flex items-center justify-between">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <li key={tab.id} className="flex-1">
                <button
                  onClick={() => setActiveTab(tab.id)}
                  className="w-full flex flex-col items-center justify-center gap-1 p-2 relative"
                >
                  <Icon className={cn("w-5 h-5 transition-colors z-10", isActive ? tab.color : "text-slate-400 dark:text-slate-500")} />
                  <span className={cn("text-[10px] font-semibold transition-colors z-10", isActive ? tab.color : "text-slate-400 dark:text-slate-500")}>
                    {tab.label}
                  </span>
                  {isActive && (
                    <div className={cn("absolute inset-0 bg-slate-100 dark:bg-slate-800 rounded-xl -z-0", "opacity-50")} />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

    </div>
  );
}


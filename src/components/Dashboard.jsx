import React from 'react';

/**
 * StatCard Component
 * Displays a single statistic with an icon, value, and trend.
 * 
 * @param {Object} props
 * @param {string} props.title - The title of the statistic.
 * @param {string|number} props.value - The value to display.
 * @param {string} props.color - The color theme for the card.
 * @param {React.ReactNode} props.icon - The icon to display.
 * @param {string} [props.trend] - Optional trend text.
 */
const StatCard = ({ title, value, color, icon, trend }) => (
    <div className="glass-card p-6 rounded-2xl relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300 border border-white/60 shadow-lg shadow-slate-200/50">
        {/* Background decorative elements */}
        <div className={`absolute -right-6 -top-6 w-24 h-24 rounded-full opacity-10 group-hover:scale-150 transition-transform duration-500 ${color.replace('text-', 'bg-')}`}></div>

        <div className="relative z-10 flex justify-between items-start">
            <div>
                <p className="text-sm font-semibold text-slate-500 mb-1 uppercase tracking-wide">{title}</p>
                <h3 className="text-3xl font-bold text-slate-800 tracking-tight">{value}</h3>
                {trend && (
                    <div className="flex items-center gap-1.5 mt-2">
                        <span className="bg-green-100 text-green-700 text-[10px] font-bold px-1.5 py-0.5 rounded-md flex items-center">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3 h-3">
                                <path fillRule="evenodd" d="M12 7c1.104 0 2 .896 2 2 0 1.104-.896 2-2 2a2 2 0 110-4zm0 10c1.104 0 2 .896 2 2 0 1.104-.896 2-2 2a2 2 0 110-4zm-6-6c1.104 0 2 .896 2 2 0 1.104-.896 2-2 2a2 2 0 110-4zm0 10c1.104 0 2 .896 2 2 0 1.104-.896 2-2 2a2 2 0 110-4zm6-16C6.477 5 2 9.477 2 15s4.477 10 10 10 10-4.477 10-10S17.523 5 12 5zM4 15c0-4.418 3.582-8 8-8s8 3.582 8 8-3.582 8-8 8-8-3.582-8-8z" clipRule="evenodd" />
                            </svg>
                            {trend.split(' ')[0]}
                        </span>
                        <span className="text-xs text-slate-400 font-medium">from last week</span>
                    </div>
                )}
            </div>
            <div className={`p-3.5 rounded-xl ${color} bg-opacity-10 backdrop-blur-md shadow-inner ring-1 ring-white/50`}>
                {icon}
            </div>
        </div>
    </div>
);

const Dashboard = ({ tasks }) => {
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(t => t.status === 'Completed').length;
    const pendingTasks = tasks.filter(t => t.status === 'Pending').length;
    const inProgressTasks = tasks.filter(t => t.status === 'In Progress').length;
    const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <StatCard
                title="Total Tasks"
                value={totalTasks}
                color="text-blue-600 bg-blue-50"
                trend="+12%"
                icon={
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12" />
                    </svg>
                }
            />
            <StatCard
                title="Completed"
                value={completedTasks}
                color="text-emerald-600 bg-emerald-50"
                trend="+5%"
                icon={
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                }
            />
            <StatCard
                title="In Progress"
                value={inProgressTasks}
                color="text-amber-600 bg-amber-50"
                icon={
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                }
            />
            <StatCard
                title="Completion Rate"
                value={`${completionRate}%`}
                color="text-violet-600 bg-violet-50"
                trend="+2%"
                icon={
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
                    </svg>
                }
            />
        </div>
    );
};

export default Dashboard;

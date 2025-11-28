import React from 'react';

/**
 * TaskCard Component
 * Displays individual task details including title, description, status, priority, and assignee.
 * Click on the card to cycle through statuses: Pending → In Progress → Completed → Pending
 * 
 * @param {Object} props
 * @param {Object} props.task - The task object containing details.
 * @param {Object} props.assignee - The employee object assigned to the task.
 * @param {Function} props.onUpdateStatus - Callback to update task status.
 */
const TaskCard = ({ task, assignee, onUpdateStatus }) => {
    const statusColors = {
        'Pending': 'bg-slate-100 text-slate-600 border-slate-200',
        'In Progress': 'bg-amber-50 text-amber-700 border-amber-200',
        'Completed': 'bg-emerald-50 text-emerald-700 border-emerald-200',
    };

    const priorityColors = {
        'High': 'bg-red-50 text-red-700 border-red-200',
        'Medium': 'bg-orange-50 text-orange-700 border-orange-200',
        'Low': 'bg-blue-50 text-blue-700 border-blue-200',
    };

    return (
        <div
            onClick={() => onUpdateStatus(task.id)}
            className="glass-card p-5 rounded-2xl group cursor-pointer border border-white/60 hover:border-indigo-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
        >
            {/* Decorative gradient blob */}
            <div className="absolute -right-10 -top-10 w-32 h-32 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 rounded-full blur-2xl group-hover:from-indigo-500/10 group-hover:to-purple-500/10 transition-colors"></div>

            <div className="flex justify-between items-start mb-4 relative z-10">
                <div className="flex gap-2">
                    <span className={`text-[10px] uppercase tracking-wider font-bold px-2.5 py-1 rounded-full border ${statusColors[task.status]} flex items-center gap-1.5`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${task.status === 'Completed' ? 'bg-emerald-500' : task.status === 'In Progress' ? 'bg-amber-500' : 'bg-slate-400'}`}></span>
                        {task.status}
                    </span>
                    {task.priority && (
                        <span className={`text-[10px] uppercase tracking-wider font-bold px-2.5 py-1 rounded-full border ${priorityColors[task.priority]}`}>
                            {task.priority}
                        </span>
                    )}
                </div>
            </div>

            <h3 className="text-lg font-bold text-slate-800 mb-2 group-hover:text-indigo-600 transition-colors line-clamp-1">{task.title}</h3>
            <p className="text-slate-500 text-sm mb-5 line-clamp-2 leading-relaxed h-10">{task.description}</p>

            <div className="flex items-center justify-between pt-4 border-t border-slate-100/50 relative z-10">
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <img
                            src={assignee?.avatar}
                            alt={assignee?.name}
                            className="w-8 h-8 rounded-full ring-2 ring-white shadow-sm object-cover"
                        />
                        <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs font-semibold text-slate-700">{assignee?.name}</span>
                        <span className="text-[10px] text-slate-400 font-medium flex items-center gap-1">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3 h-3">
                                <path fillRule="evenodd" d="M5.75 2a.75.75 0 01.75.75V4h7V2.75a.75.75 0 011.5 0V4h.25A2.75 2.75 0 0118 6.75v8.5A2.75 2.75 0 0115.25 18H4.75A2.75 2.75 0 012 15.25v-8.5A2.75 2.75 0 014.75 4H5V2.75A.75.75 0 015.75 2zm-1 5.5c-.69 0-1.25.56-1.25 1.25v6.5c0 .69.56 1.25 1.25 1.25h10.5c.69 0 1.25-.56 1.25-1.25v-6.5c0-.69-.56-1.25-1.25-1.25H4.75z" clipRule="evenodd" />
                            </svg>
                            {task.dueDate}
                        </span>
                    </div>
                </div>
                <button
                    onClick={(e) => e.stopPropagation()}
                    className="w-8 h-8 flex items-center justify-center rounded-full text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                    </svg>
                </button>
            </div>
        </div>
    );
};

export default TaskCard;

import React, { useState } from 'react';
import TaskCard from './TaskCard';

/**
 * TaskList Component
 * Displays a list of tasks with filtering capabilities.
 * 
 * @param {Object} props
 * @param {Array} props.tasks - Array of task objects.
 * @param {Array} props.employees - Array of employee objects.
 * @param {Function} props.onUpdateStatus - Callback to update task status.
 */
const TaskList = ({ tasks, employees, onUpdateStatus }) => {
    const [filter, setFilter] = useState('All');

    const filteredTasks = filter === 'All'
        ? tasks
        : tasks.filter(task => task.status === filter);

    const filters = ['All', 'Pending', 'In Progress', 'Completed'];

    return (
        <div>
            {/* Modern Segmented Control Filter */}
            <div className="flex justify-center mb-10">
                <div className="bg-slate-100/80 backdrop-blur-sm p-1.5 rounded-2xl inline-flex shadow-inner border border-slate-200/50">
                    {filters.map(f => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 relative ${filter === f
                                ? 'text-indigo-700 shadow-sm'
                                : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50'
                                }`}
                        >
                            {filter === f && (
                                <div className="absolute inset-0 bg-white rounded-xl shadow-sm border border-slate-100 -z-10 animate-in fade-in zoom-in duration-200"></div>
                            )}
                            {f}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100">
                {filteredTasks.length > 0 ? (
                    filteredTasks.map(task => (
                        <TaskCard
                            key={task.id}
                            task={task}
                            assignee={employees.find(e => e.id === task.assigneeId)}
                            onUpdateStatus={onUpdateStatus}
                        />
                    ))
                ) : (
                    <div className="col-span-full flex flex-col items-center justify-center py-20 text-slate-400 bg-white/40 backdrop-blur-sm rounded-3xl border border-dashed border-slate-200 animate-in fade-in zoom-in duration-500">
                        <div className="w-20 h-20 bg-gradient-to-br from-slate-50 to-slate-100 rounded-full flex items-center justify-center mb-6 shadow-inner ring-4 ring-white">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10 text-slate-300">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold text-slate-600 mb-2">No tasks found</h3>
                        <p className="text-slate-500 max-w-xs text-center">There are no tasks matching the current filter. Try selecting a different status.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TaskList;

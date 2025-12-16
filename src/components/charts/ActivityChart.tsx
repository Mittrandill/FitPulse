import React from 'react';
import type { WorkoutLog } from '../../types';
import { getTodayDateString } from '../../utils/helpers';

interface ActivityChartProps {
    logs: WorkoutLog[];
}

export const ActivityChart = ({ logs }: ActivityChartProps) => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const today = new Date();
    const data = Array.from({ length: 7 }, (_, i) => {
        const d = new Date(today);
        d.setDate(d.getDate() - (6 - i));
        const dateStr = d.toISOString().split('T')[0];
        const dayLogs = logs.filter(l => l.date === dateStr);
        const totalMin = dayLogs.reduce((acc, l) => acc + l.duration, 0);
        return { day: days[d.getDay()], value: totalMin, date: dateStr };
    });

    const maxVal = Math.max(...data.map(d => d.value), 60);

    return (
        <div className="flex items-end justify-between h-32 gap-2 mt-4 px-2">
            {data.map((d, i) => (
                <div key={i} className="flex flex-col items-center gap-2 flex-1 group">
                    <div className="relative w-full flex justify-center h-24 items-end">
                        <div
                            className={`w-full max-w-[12px] sm:max-w-[20px] rounded-t-lg transition-all duration-1000 ${d.date === getTodayDateString() ? 'bg-[#ccf303]' : 'bg-zinc-800 group-hover:bg-zinc-700'}`}
                            style={{ height: `${Math.max((d.value / maxVal) * 100, 5)}%` }}
                        ></div>
                        {d.value > 0 && (
                            <div className="absolute -top-6 text-[10px] text-[#ccf303] opacity-0 group-hover:opacity-100 transition-opacity font-bold">
                                {d.value}m
                            </div>
                        )}
                    </div>
                    <span className={`text-[10px] font-medium ${d.date === getTodayDateString() ? 'text-white' : 'text-zinc-600'}`}>{d.day}</span>
                </div>
            ))}
        </div>
    );
};

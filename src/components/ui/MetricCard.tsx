import React from 'react';
import { TrendingUp } from 'lucide-react';
import { THEME } from '../../constants/theme';

interface MetricCardProps {
    icon: any;
    label: string;
    value: string;
    subtext: string;
    color: string;
}

export const MetricCard = ({ icon: Icon, label, value, subtext, color }: MetricCardProps) => (
    <div className={`${THEME.card} p-5 rounded-3xl border ${THEME.border} flex flex-col gap-3 relative overflow-hidden group ${THEME.cardHover} transition-all duration-300`}>
        {/* Ambient Glow */}
        <div className={`absolute -right-6 -top-6 w-32 h-32 rounded-full ${color} opacity-5 blur-3xl group-hover:opacity-10 transition-opacity`}></div>

        <div className="flex justify-between items-start z-10">
            <div className={`p-2.5 rounded-2xl bg-white/5 ${color.replace('bg-', 'text-')}`}>
                <Icon size={20} />
            </div>
        </div>
        <div className="z-10 mt-1">
            <h3 className="text-3xl font-bold text-white tracking-tighter">{value}</h3>
            <p className="text-sm text-zinc-400 font-medium">{label}</p>
        </div>
        <div className="text-xs text-zinc-500 font-medium flex items-center gap-1 z-10">
            <div className="bg-emerald-500/10 px-1.5 py-0.5 rounded text-emerald-500 flex items-center gap-1">
                <TrendingUp size={10} />
                <span>{subtext}</span>
            </div>
        </div>
    </div>
);

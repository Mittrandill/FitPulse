import React from 'react';
import { CheckCircle2 } from 'lucide-react';

interface ToastProps {
    message: string;
    onClose: () => void;
}

export const Toast = ({ message, onClose }: ToastProps) => (
    <div
        className="fixed top-6 left-1/2 -translate-x-1/2 bg-zinc-800 text-white px-6 py-3 rounded-full shadow-2xl border border-zinc-700 flex items-center gap-3 z-[100] animate-fade-in cursor-pointer"
        onClick={onClose}
    >
        <CheckCircle2 size={18} className="text-[#ccf303]" />
        <span className="text-sm font-bold">{message}</span>
    </div>
);

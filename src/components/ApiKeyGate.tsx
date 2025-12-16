import React, { useState, useEffect } from 'react';
import { Bot, CalendarRange, TrendingUp, Zap, ArrowRight, Loader2 } from 'lucide-react';

interface ApiKeyGateProps {
    children?: React.ReactNode;
}

export const ApiKeyGate = ({ children }: ApiKeyGateProps) => {
    const [hasKey, setHasKey] = useState(false);
    const [checking, setChecking] = useState(true);
    const [onboardingStep, setOnboardingStep] = useState(0);

    useEffect(() => {
        const checkKey = async () => {
            if (process.env.API_KEY) {
                setHasKey(true);
                setChecking(false);
                return;
            }
            try {
                const w = window as any;
                if (w.aistudio && w.aistudio.hasSelectedApiKey) {
                    const selected = await w.aistudio.hasSelectedApiKey();
                    setHasKey(selected);
                }
            } catch (e) {
                console.error(e);
            } finally {
                setChecking(false);
            }
        };
        checkKey();
    }, []);

    const handleSelectKey = async () => {
        const w = window as any;
        if (w.aistudio && w.aistudio.openSelectKey) {
            await w.aistudio.openSelectKey();
            setHasKey(true);
        }
    };

    const nextStep = () => setOnboardingStep(prev => prev + 1);

    if (checking) return <div className="min-h-screen bg-black flex items-center justify-center text-white"><Loader2 className="animate-spin" size={32} /></div>;

    if (!hasKey) {
        const slides = [
            { icon: Bot, title: "Pulse AI", desc: "Your personal AI fitness and nutrition coach.", color: "text-[#ccf303]" },
            { icon: CalendarRange, title: "Smart Planning", desc: "Adaptive workout and meal plans.", color: "text-blue-400" },
            { icon: TrendingUp, title: "Track Progress", desc: "Visual insights for your journey.", color: "text-orange-400" }
        ];

        if (onboardingStep < slides.length) {
            const slide = slides[onboardingStep];
            return (
                <div className="min-h-screen bg-black flex flex-col justify-between p-8 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-[#ccf303]/10 to-transparent blur-3xl pointer-events-none"></div>
                    <div className="flex justify-end pt-4"><button onClick={() => setOnboardingStep(slides.length)} className="text-zinc-500 text-sm">Skip</button></div>
                    <div className="flex-1 flex flex-col justify-center items-center text-center gap-6 animate-fade-in">
                        <div className="w-24 h-24 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center relative">
                            <div className={`absolute inset-0 opacity-20 blur-xl bg-current ${slide.color}`}></div>
                            <slide.icon size={48} className={slide.color} />
                        </div>
                        <div><h1 className="text-3xl font-bold text-white mb-3">{slide.title}</h1><p className="text-zinc-400 max-w-xs mx-auto">{slide.desc}</p></div>
                    </div>
                    <div className="flex flex-col gap-6 items-center">
                        <div className="flex gap-2">{slides.map((_, i) => (<div key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i === onboardingStep ? `w-8 bg-[#ccf303]` : 'w-2 bg-zinc-800'}`}></div>))}</div>
                        <button onClick={nextStep} className="w-full py-4 bg-white text-black rounded-full font-bold text-lg hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2">Next <ArrowRight size={20} /></button>
                    </div>
                </div>
            );
        }
        return (
            <div className="min-h-screen bg-black flex flex-col items-center justify-center p-6 text-center space-y-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#ccf303]/20 via-black/50 to-black pointer-events-none"></div>
                <div className="relative z-10 flex flex-col items-center">
                    <div className="w-24 h-24 rounded-3xl bg-[#ccf303] flex items-center justify-center rotate-3 mb-6 shadow-[0_0_30px_rgba(204,243,3,0.3)]"><Zap size={48} className="text-black" /></div>
                    <h1 className="text-4xl font-bold text-white tracking-tight mb-3">Connect Pulse</h1>
                    <p className="text-zinc-400 max-w-xs mx-auto mb-8">Enable AI features by connecting your API key.</p>
                    <button onClick={handleSelectKey} className="bg-[#ccf303] text-black px-8 py-4 rounded-full font-bold text-lg hover:shadow-[0_0_20px_rgba(204,243,3,0.4)] hover:scale-105 transition-all flex items-center gap-2 w-full max-w-xs justify-center">Connect API Key <ArrowRight size={20} /></button>
                </div>
            </div>
        );
    }
    return <>{children}</>;
};

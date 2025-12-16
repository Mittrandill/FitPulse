import React from 'react';

interface WeightChartProps {
    data: { date: string; weight: number }[];
}

export const WeightChart = ({ data }: WeightChartProps) => {
    const minW = Math.min(...data.map(d => d.weight)) - 1;
    const maxW = Math.max(...data.map(d => d.weight)) + 1;

    const width = 300;
    const height = 100;
    const points = data.map((d, i) => {
        const x = (i / (data.length - 1)) * width;
        const y = height - ((d.weight - minW) / (maxW - minW)) * height;
        return `${x},${y}`;
    }).join(' ');

    return (
        <div className="w-full overflow-hidden">
            <svg viewBox={`0 0 ${width} ${height + 30}`} className="w-full h-40 overflow-visible">
                <defs>
                    <linearGradient id="lineGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#ccf303" stopOpacity="0.5" />
                        <stop offset="100%" stopColor="#ccf303" stopOpacity="0" />
                    </linearGradient>
                </defs>
                <path d={`M0,${height} ${points} L${width},${height}`} fill="url(#lineGradient)" />
                <polyline fill="none" stroke="#ccf303" strokeWidth="3" points={points} strokeLinecap="round" strokeLinejoin="round" />
                {data.map((d, i) => {
                    const x = (i / (data.length - 1)) * width;
                    const y = height - ((d.weight - minW) / (maxW - minW)) * height;
                    return (
                        <g key={i}>
                            <circle cx={x} cy={y} r="4" fill="#09090b" stroke="#ccf303" strokeWidth="2" />
                            <text x={x} y={height + 20} textAnchor="middle" fill="#52525b" fontSize="10">{d.date}</text>
                            {i === data.length - 1 && (
                                <text x={x} y={y - 12} textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold">{d.weight}kg</text>
                            )}
                        </g>
                    );
                })}
            </svg>
        </div>
    );
};

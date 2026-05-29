'use client'
import { useState, useEffect } from "react";

export default function Navbar(){
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll)
    },[])

    return(
        <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 transition-all duration-300"
        style={{
            background: scrolled ? 'rgba(14,14,16,0.92)' : 'transparent',
            backdropFilter: scrolled ? 'blur(12px)' : 'none',
            borderBottom: scrolled ? '0.5px solid rgba(255,255,255,0.08)' : 'none',
        }}>
            <span className="font-mono text-sm font-medium text-white">
                SK<span style={{ color: '#7F77DD' }}>.</span>
            </span>

            <div className="hidden md:flex items-center gap-8">
                {['experience', 'projects', 'skills', 'contact'].map((s) => (
                    <a
                        key={s}
                        href={`#${s}`}
                        className="text-xs transition-colors duration-200"
                        style={{ color: '#888780' }}
                        onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
                        onMouseLeave={e => (e.currentTarget.style.color = '#888780')}
                    >
                    {s}
                    </a>
                ))}
            </div>

            <span
                className="flex items-center gap-2 text-xs px-3 py-1.5 rounded-full font-medium"
                style={{ background: '#04342C', color: '#5DCAA5', border: '0.5px solid #0F6E56' }}
            >
                <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: '#5DCAA5', animation: 'pulse 2s infinite' }}
                />
                seeking fall &apos;26 / full-time
            </span>
        </nav>
    );
}
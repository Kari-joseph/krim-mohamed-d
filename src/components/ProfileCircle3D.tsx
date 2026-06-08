import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Crosshair, ShieldCheck, Settings } from 'lucide-react';
import profileImg from '../assets/images/profile_avatar_1780922547354.png';

interface ProfileCircle3DProps {
  theme: 'orange' | 'navy';
}

export default function ProfileCircle3D({ theme }: ProfileCircle3DProps) {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    // Calculate relative cursor position from center (-0.5 to 0.5)
    const mouseX = (e.clientX - rect.left) / width - 0.5;
    const mouseY = (e.clientY - rect.top) / height - 0.5;
    
    // Smooth responsive tilt multiplier
    setRotate({
      x: -mouseY * 22, // Tilt on X-axis (up/down)
      y: mouseX * 22,  // Tilt on Y-axis (left/right)
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotate({ x: 0, y: 0 });
  };

  const isOrange = theme === 'orange';
  const accentText = isOrange ? 'text-orange-400' : 'text-cyan-400';
  const accentBorder = isOrange ? 'border-orange-500/30' : 'border-cyan-500/30';
  const glowShadow = isOrange 
    ? 'shadow-[0_0_35px_rgba(249,115,22,0.25)]' 
    : 'shadow-[0_0_35px_rgba(6,182,212,0.25)]';
  const laserColor = isOrange ? 'bg-orange-500' : 'bg-cyan-500';

  return (
    <div className="relative flex flex-col items-center justify-center p-6 select-none">
      
      {/* Container holding the 3D perspective elements */}
      <div 
        className="relative w-72 h-72 sm:w-80 sm:h-80 cursor-grab active:cursor-grabbing"
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{ perspective: '1000px' }}
      >
        <motion.div
          animate={{
            rotateX: rotate.x,
            rotateY: rotate.y,
            scale: isHovered ? 1.05 : 1
          }}
          transition={{ type: 'spring', stiffness: 150, damping: 15 }}
          className="w-full h-full relative rounded-full flex items-center justify-center pointer-events-auto"
          style={{ transformStyle: 'preserve-3d' }}
        >
          
          {/* Cybernetic outer rings backplate */}
          <div className={`absolute inset-0 rounded-full border-2 border-dashed ${accentBorder} animate-spin-slow opacity-60 z-0`} />
          <div className="absolute inset-4 rounded-full border border-white/5 bg-slate-950/20 backdrop-blur-sm z-0" />

          {/* Glowing laser calibration target cross line */}
          <div className="absolute w-full h-px bg-white/5 left-0 top-1/2 -translate-y-1/2 z-0 pointer-events-none" />
          <div className="absolute h-full w-px bg-white/5 top-0 left-1/2 -translate-x-1/2 z-0 pointer-events-none" />

          {/* Micro dots aligned at outer edges */}
          <span className={`absolute top-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full ${laserColor} shadow-md opacity-80 z-20`} />
          <span className={`absolute bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full ${laserColor} shadow-md opacity-80 z-20`} />
          <span className={`absolute left-1 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full ${laserColor} shadow-md opacity-80 z-20`} />
          <span className={`absolute right-1 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full ${laserColor} shadow-md opacity-80 z-20`} />

          {/* The Actual Circular Photo Ring Frame with 3D Depth shadows */}
          <div 
            className={`w-[84%] h-[84%] rounded-full p-1.5 border-2 ${accentBorder} bg-gradient-to-tr from-slate-950 via-slate-900 to-slate-800 ${glowShadow} overflow-hidden z-10 relative flex items-center justify-center`}
            style={{ transform: 'translateZ(40px)' }}
          >
            {/* Embedded glassmorphic ring overlay inside image */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-white/5 z-20 rounded-full pointer-events-none" />
            
            {/* The high quality profile image */}
            <img 
              src={profileImg} 
              alt="KRIM Mohammed Diyaa Eddine Profile" 
              className="w-full h-full object-cover rounded-full grayscale hover:grayscale-0 transition-all duration-500 scale-102"
              referrerPolicy="no-referrer"
            />

            {/* Target Reticle Crosshair elements in center-depth */}
            <div className="absolute inset-10 rounded-full border border-dashed border-white/10 z-20 flex items-center justify-center pointer-events-none opacity-40">
              <Crosshair className={`w-10 h-10 ${accentText}`} />
            </div>
          </div>

          {/* Hover Calibration UI labels - Floating in outer Space */}
          <div 
            className="absolute top-1/3 -left-4 bg-slate-950/85 border border-white/10 backdrop-blur-md px-2.5 py-1 rounded-md z-30 font-mono text-[9px] text-slate-300 hidden sm:block shadow-lg"
            style={{ transform: 'translateZ(65px)' }}
          >
            <span className="text-slate-500 block uppercase">AZIMUTH</span>
            <span className={`${accentText} font-bold`}>{(rotate.y * 3.14).toFixed(2)}°</span>
          </div>

          <div 
            className="absolute bottom-1/3 -right-6 bg-slate-950/85 border border-white/10 backdrop-blur-md px-2.5 py-1 rounded-md z-30 font-mono text-[9px] text-slate-300 hidden sm:block shadow-lg"
            style={{ transform: 'translateZ(65px)' }}
          >
            <span className="text-slate-500 block uppercase">ELEVATION</span>
            <span className={`${accentText} font-bold`}>{(rotate.x * -1.82).toFixed(2)}°</span>
          </div>

          <div 
            className="absolute -bottom-2 bg-slate-950/90 border border-white/10 backdrop-blur-md px-3 py-1.5 rounded-lg z-30 font-mono text-[9px] text-slate-300 flex items-center gap-2 shadow-xl border-l-2 border-l-emerald-500"
            style={{ transform: 'translateZ(50px)' }}
          >
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
            <span className="text-slate-400">STATUS:</span>
            <span className="text-emerald-400 font-bold uppercase tracking-widest">Commissioned</span>
          </div>

        </motion.div>
      </div>

    </div>
  );
}

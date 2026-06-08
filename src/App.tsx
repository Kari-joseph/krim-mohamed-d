/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, 
  Settings, 
  Briefcase, 
  GraduationCap, 
  FolderGit2, 
  Award, 
  Mail, 
  Phone, 
  Linkedin, 
  MapPin, 
  Globe, 
  Languages, 
  CheckCircle2, 
  FileText, 
  ChevronRight,
  Gauge,
  Activity,
  Layers,
  Sparkles,
  Box
} from 'lucide-react';

import { ThemeMode } from './types';
import { translations } from './translations';
import { KPIs, BiographyTags, SkillsList, SoftwareSkillsList, Experiences, Certificates, Internships } from './portfolioData';
import DesalinationLab3D from './components/DesalinationLab3D';
import PumpAlignment3D from './components/PumpAlignment3D';
import ProfileCircle3D from './components/ProfileCircle3D';
import marineBg from './assets/images/marine_background_1780924633074.png';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>('navy');
  const [lang, setLang] = useState<'en' | 'fr'>('en');
  const [activeTab, setActiveTab] = useState<'profile' | 'projects'>('profile');
  
  // Custom contact form state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMsg, setContactMsg] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Active translation dictionary
  const t = translations[lang];

  // Colors based on theme
  const getThemeColors = () => {
    if (theme === 'orange') {
      return {
        bg: 'bg-gradient-to-br from-amber-950/25 to-[#0b0502]/40 text-orange-100 backdrop-blur-xl',
        cardBg: 'bg-white/5 backdrop-blur-lg border border-white/10 [box-shadow:0_8px_32px_0_rgba(12,6,2,0.37)] hover:border-orange-500/30 transition-all duration-300',
        textAccent: 'text-orange-400',
        borderAccent: 'border-white/10',
        accentBtn: 'bg-orange-500 hover:bg-orange-400 text-slate-950 border-orange-400/30 font-medium tracking-wide shadow-[0_0_20px_rgba(249,115,22,0.2)]',
        glow: 'shadow-[0_0_30px_rgba(249,115,22,0.15)]',
        tagBg: 'bg-white/5 border border-white/10 text-orange-200 backdrop-blur-md',
      };
    } else {
      return {
        bg: 'bg-gradient-to-br from-slate-950/20 to-[#020512]/40 text-slate-100 backdrop-blur-xl',
        cardBg: 'bg-white/5 backdrop-blur-lg border border-white/10 [box-shadow:0_8px_32px_0_rgba(15,23,42,0.37)] hover:border-cyan-500/30 transition-all duration-300',
        textAccent: 'text-cyan-400',
        borderAccent: 'border-white/10',
        accentBtn: 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 border-cyan-400/30 font-medium tracking-wide shadow-[0_0_20px_rgba(6,182,212,0.2)]',
        glow: 'shadow-[0_0_30px_rgba(6,182,212,0.15)]',
        tagBg: 'bg-white/5 border border-white/10 text-slate-300 backdrop-blur-md',
      };
    }
  };

  const c = getThemeColors();

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (contactName && contactEmail && contactMsg) {
      setFormSubmitted(true);
      setTimeout(() => {
        setFormSubmitted(false);
        setContactName('');
        setContactEmail('');
        setContactMsg('');
      }, 4000);
    }
  };

  return (
    <div className={`min-h-screen ${theme === 'orange' ? 'bg-[#0a0604]' : 'bg-[#090b16]'} ${theme === 'orange' ? 'text-amber-100' : 'text-slate-200'} font-sans relative antialiased selection:bg-cyan-500 selection:text-slate-950 overflow-x-hidden`}>
      
      {/* 4K Marine Scenic Background Wallpaper */}
      <div 
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat pointer-events-none opacity-[0.18] transition-opacity duration-1000 saturate-[1.25] brightness-[0.7] mix-blend-lighten"
        style={{ backgroundImage: `url(${marineBg})` }}
      />

      {/* Mesh Background Glows */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {theme === 'orange' ? (
          <>
            <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-orange-600/10 blur-[130px] animate-pulse" style={{ animationDuration: '10s' }} />
            <div className="absolute bottom-[20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-amber-600/15 blur-[140px] animate-pulse" style={{ animationDuration: '14s' }} />
            <div className="absolute top-[40%] right-[30%] w-[35%] h-[35%] rounded-full bg-yellow-500/5 blur-[100px]" />
          </>
        ) : (
          <>
            <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-600/15 blur-[130px] animate-pulse" style={{ animationDuration: '10s' }} />
            <div className="absolute bottom-[20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-indigo-600/20 blur-[140px] animate-pulse" style={{ animationDuration: '14s' }} />
            <div className="absolute top-[40%] right-[30%] w-[35%] h-[35%] rounded-full bg-emerald-500/5 blur-[100px]" />
          </>
        )}
      </div>

      {/* Structural background Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:5rem_5.1rem] pointer-events-none z-0"></div>
      
      {/* ── HEADER / NAVIGATION ── */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-slate-950/40 backdrop-blur-xl border-b border-white/10 shadow-xl transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between">
          
          {/* Logo Brand area */}
          <div className="flex items-center gap-3">
            <div className={`p-1.5 rounded-lg border flex items-center justify-center transition-all duration-350 ${
              theme === 'orange' 
                ? 'bg-orange-500/10 border-orange-500/30 text-orange-400 shadow-[0_0_15px_rgba(249,115,22,0.15)]' 
                : 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.15)]'
            } hover:rotate-[15deg] cursor-pointer`}>
              <Box className="w-4.5 h-4.5 animate-spin-slow" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className={`w-1.5 h-1.5 rounded-full ${theme === 'orange' ? 'bg-orange-500 animate-pulse' : 'bg-cyan-500 animate-pulse'}`}></span>
                <span className="font-bold tracking-tight text-sm text-white">KMDE <span className={theme === 'orange' ? 'text-orange-400' : 'text-cyan-400'}>3D</span></span>
              </div>
              <span className="font-mono text-[9px] tracking-widest text-slate-400 uppercase hidden sm:inline leading-none mt-0.5">PIPING &amp; COMMISSIONING</span>
            </div>
          </div>

          {/* Nav Items */}
          <nav className="hidden lg:flex items-center gap-2">
            {[
              { href: "#about", label: t.navAbout, icon: User },
              { href: "#skills", label: t.navSkills, icon: Activity },
              { href: "#experience", label: t.navExperience, icon: Briefcase },
              { href: "#software", label: t.navSoftware, icon: Layers },
              { href: "#education", label: t.navEducation, icon: GraduationCap },
              { href: "#certs", label: t.navCerts, icon: Award },
              { href: "#lab3d", label: t.navLab, icon: Box, glow: true },
            ].map((item, index) => {
              const IconComp = item.icon;
              return (
                <a 
                  key={index}
                  href={item.href} 
                  className="group flex items-center gap-2.5 px-3 py-1.5 rounded-xl text-xs font-mono tracking-wider uppercase text-slate-400 hover:text-white hover:bg-white/5 transition-all duration-300 [perspective:200px]"
                >
                  {/* Isometric 3D Plate container */}
                  <div className={`relative flex items-center justify-center w-6 h-6 rounded-md bg-white/5 border border-white/10 [transform-style:preserve-3d] transition-all duration-300 group-hover:scale-110 group-hover:[transform:rotateX(25deg)_rotateY(25deg)_translateZ(4px)] group-hover:border-white/20 shadow-sm ${
                    item.glow 
                      ? theme === 'orange' 
                        ? 'shadow-[0_0_10px_rgba(249,115,22,0.15)] border-orange-500/25' 
                        : 'shadow-[0_0_10px_rgba(6,182,212,0.15)] border-cyan-500/25'
                      : ''
                  }`}>
                    {/* Shadow layer offset in Z space */}
                    <div className="absolute inset-0 rounded-md bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 [transform:translateZ(-3px)]" />
                    
                    <IconComp className={`w-3.5 h-3.5 transition-all duration-300 ${
                      theme === 'orange' 
                        ? 'group-hover:text-orange-400' 
                        : 'group-hover:text-cyan-400'
                    } ${item.glow ? 'animate-pulse' : ''}`} />
                  </div>
                  <span className="relative select-none">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Theme & Language Toggles */}
          <div className="flex items-center gap-3">
            
            {/* Language toggle switcher */}
            <button 
              onClick={() => setLang(lang === 'en' ? 'fr' : 'en')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-slate-800 text-xs font-mono text-slate-400 hover:text-white transition-all bg-slate-900/40 cursor-pointer"
            >
              <Languages className="w-3.5 h-3.5 text-slate-500" />
              <span>{lang.toUpperCase()}</span>
            </button>

            {/* Orange vs Navy Twilight toggle button */}
            <button
              onClick={() => setTheme(theme === 'navy' ? 'orange' : 'navy')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-slate-800 text-xs font-mono text-slate-400 hover:text-white transition-all bg-slate-900/40 cursor-pointer"
              title="Toggle orange-iron ore vs navy-twilight palette"
            >
              <span className={`w-3 h-3 rounded-full ${theme === 'orange' ? 'bg-orange-500' : 'bg-cyan-500'} inline-block`}></span>
              <span className="hidden md:inline">{theme === 'orange' ? 'Navy Mode' : 'Orange Mode'}</span>
            </button>

            {/* Direct primary email CTA */}
            <a 
              href="#contact" 
              className={`hidden sm:inline-flex items-center justify-center px-4 py-2 rounded font-mono text-xs tracking-wider uppercase border transition-all duration-300 font-medium ${c.accentBtn} ${c.glow}`}
            >
              {t.contactBtn}
            </a>
          </div>

        </div>
      </header>

      {/* ── HERO SECTION ── */}
      <section className="relative overflow-hidden min-h-screen flex items-center justify-center pt-28 pb-16 px-6">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <span className={`font-mono text-xs tracking-widest uppercase block ${c.textAccent} font-semibold`}>
              Mechanical &amp; Piping Commissioning Engineer
            </span>
            
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
              KRIM Mohammed <br />
              <span className={c.textAccent}>Diyaa Eddine</span>
            </h1>
            
            <p className="text-slate-400 text-sm sm:text-base max-w-xl leading-relaxed font-sans">
              {t.heroSub}
            </p>

            {/* Address & Direct coordinates */}
            <div className="flex flex-wrap gap-4 text-xs font-mono text-slate-500 pt-2">
              <span className="flex items-center gap-1.5 hover:text-slate-300 transition-colors">
                <MapPin className="w-3.5 h-3.5 text-slate-500" />
                {t.heroLoc}
              </span>
              <span className="flex items-center gap-1.5 hover:text-slate-300 transition-colors">
                <Phone className="w-3.5 h-3.5 text-slate-500" />
                +213 665 120 707
              </span>
              <span className="flex items-center gap-1.5 hover:text-slate-300 transition-colors">
                <Mail className="w-3.5 h-3.5 text-slate-500" />
                krim.diyae@gmail.com
              </span>
              <a 
                href="https://www.linkedin.com/in/krim-mohammed/" 
                target="_blank" 
                rel="noreferrer" 
                className="flex items-center gap-1.5 text-slate-500 hover:text-cyan-400 transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
                linkedin.com/in/krim-mohammed
              </a>
            </div>

            {/* Big Action buttons */}
            <div className="flex flex-wrap gap-3 pt-4">
              <a 
                href="#lab3d" 
                className="bg-white/5 border border-white/10 text-slate-200 hover:bg-white/10 hover:text-white px-5 py-3 rounded-lg text-xs font-mono tracking-wider uppercase transition-all flex items-center gap-2 backdrop-blur-md shadow-lg"
              >
                <Activity className={`w-4 h-4 ${theme === 'orange' ? 'text-orange-400' : 'text-cyan-400'}`} />
                Launch 3D Lab
              </a>
              <a 
                href="#alignment-sim" 
                className="bg-white/5 border border-white/10 text-slate-200 hover:bg-white/10 hover:text-white px-5 py-3 rounded-lg text-xs font-mono tracking-wider uppercase transition-all flex items-center gap-2 backdrop-blur-md shadow-lg"
              >
                <Gauge className={`w-4 h-4 ${theme === 'orange' ? 'text-orange-400' : 'text-cyan-400'}`} />
                Lignage Pump Alignment
              </a>
            </div>
          </div>

          {/* Hero Right KPI block Display */}
          <div className="lg:col-span-5 flex flex-col justify-center items-center lg:items-end gap-6 sm:gap-8">
            <ProfileCircle3D theme={theme} />
            <div className="grid grid-cols-2 gap-3 p-3 bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl max-w-sm w-full shadow-2xl">
              {KPIs.map((kpi) => (
                <div 
                  key={kpi.id} 
                  className={`p-5 rounded-xl transition-all duration-300 border backdrop-blur-md ${
                    kpi.accent 
                      ? 'bg-white/10 border-white/10 shadow-[inset_0_0_20px_rgba(255,255,255,0.05)]' 
                      : 'bg-white/5 border-white/5'
                  } hover:bg-white/15`}
                >
                  <span className={`text-3xl font-extrabold tracking-tight ${theme === 'orange' ? 'text-orange-400' : 'text-cyan-400'} block mb-1`}>
                    {kpi.value}
                  </span>
                  <span className="text-white text-xs font-bold block leading-snug mb-1">{kpi.label}</span>
                  <span className="text-slate-400 text-[10px] block leading-tight">{kpi.sub}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* ── PORTFOLIO BODY SECTIONS ── */}
      <main className="max-w-7xl mx-auto px-6 py-12 space-y-24">
        
        {/* ── ABOUT ME / PROFILE SECTION ── */}
        <section id="about" className="scroll-mt-24">
          <div className="flex items-center gap-4 mb-10">
            <span className={`text-xs font-mono font-bold uppercase tracking-widest ${c.textAccent}`}>01</span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white uppercase">{t.aboutTitle}</h2>
            <div className="flex-1 h-px bg-slate-800/60"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Bio left tag list */}
            <div className="lg:col-span-4 space-y-6">
              <span className="font-mono text-xs text-slate-500 uppercase block tracking-wider">{t.aboutProfileTitle}</span>
              <div className="flex flex-wrap gap-2">
                {BiographyTags.map((tag, idx) => (
                  <span 
                    key={idx} 
                    className={`px-3 py-1.5 rounded-sm text-xs font-mono border transition-all duration-300 hover:border-cyan-500/50 hover:bg-slate-900/60 ${c.tagBg}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Bio text block right */}
            <div className="lg:col-span-8 text-slate-400 space-y-6 font-sans text-sm sm:text-base leading-relaxed">
              <p>{t.aboutBio1}</p>
              <p>{t.aboutBio2}</p>
              <p>{t.aboutBio3}</p>
            </div>
          </div>
        </section>

        {/* ── SKILLS & COMPETENCIES ── */}
        <section id="skills" className="scroll-mt-24">
          <div className="flex items-center gap-4 mb-10">
            <span className={`text-xs font-mono font-bold uppercase tracking-widest ${c.textAccent}`}>02</span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white uppercase">{t.skillsTitle}</h2>
            <div className="flex-1 h-px bg-slate-800/60"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SkillsList.map((skill, index) => (
              <div 
                key={index} 
                className={`${c.cardBg} p-6 rounded-2xl relative group flex flex-col justify-between min-h-[180px] hover:-translate-y-1`}
              >
                <div>
                  <span className="text-xs font-mono text-slate-500 block mb-4">// {skill.number}</span>
                  <h4 className={`text-base font-bold text-white mb-2 leading-tight ${theme === 'orange' ? 'group-hover:text-orange-400' : 'group-hover:text-cyan-400'} transition-colors`}>
                    {skill.name}
                  </h4>
                  <p className="text-xs text-slate-450 leading-relaxed font-sans">{skill.description}</p>
                </div>
                <div className={`absolute bottom-0 left-0 h-0.5 ${theme === 'orange' ? 'bg-orange-500' : 'bg-cyan-500'} transition-all duration-300 group-hover:w-full`} style={{ width: '0%' }}></div>
              </div>
            ))}
          </div>
        </section>

        {/* ── 3D SIMULATOR LABORATORY SECTIONS ── */}
        <section id="lab3d" className="scroll-mt-24 space-y-10">
          <div className="flex items-center gap-4">
            <span className={`text-xs font-mono font-bold uppercase tracking-widest ${c.textAccent}`}>03</span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white uppercase">{t.labTitle}</h2>
            <div className="flex-1 h-px bg-slate-800/60"></div>
          </div>

          <p className="text-slate-400 text-sm max-w-2xl leading-relaxed">
            {t.labSub}
          </p>

          {/* ThreeJS Desalination plant view container */}
          <DesalinationLab3D theme={theme} />
        </section>

        {/* ── 3D PUMP SHIM SHAFT ALIGNMENT SIMULATION ── */}
        <section id="alignment-sim" className="scroll-mt-24 space-y-10">
          <div className="flex items-center gap-4">
            <span className={`text-xs font-mono font-bold uppercase tracking-widest ${c.textAccent}`}>04</span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white uppercase">{t.alignmentSimTitle}</h2>
            <div className="flex-1 h-px bg-slate-800/60"></div>
          </div>

          <p className="text-slate-400 text-sm max-w-2xl leading-relaxed">
            {t.alignmentSimSub}
          </p>

          {/* ThreeJS pump align simulator */}
          <PumpAlignment3D />
        </section>

        {/* ── WORK EXPERIENCE SHOWCASE ── */}
        <section id="experience" className="scroll-mt-24">
          <div className="flex items-center gap-4 mb-10">
            <span className={`text-xs font-mono font-bold uppercase tracking-widest ${c.textAccent}`}>05</span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white uppercase">{t.expTitle}</h2>
            <div className="flex-1 h-px bg-slate-800/60"></div>
          </div>

          <div className="space-y-12">
            {Experiences.map((exp, index) => (
              <div 
                key={index} 
                className="border-b border-slate-900 pb-12 last:border-b-0 last:pb-0"
              >
                {/* Header metadata layout */}
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-white tracking-tight">{exp.company}</h3>
                    <span className={`inline-block px-3 py-1 font-mono text-[10px] tracking-wider uppercase border border-cyan-500/20 text-cyan-400 bg-cyan-500/5 mt-2 rounded`}>
                      {exp.role}
                    </span>
                  </div>

                  <div className="text-right md:text-right flex flex-col items-start md:items-end">
                    <span className="font-mono text-xs text-orange-400 tracking-wider font-semibold">{exp.period}</span>
                    <span className="text-slate-500 text-xs mt-1">⌖ {exp.location}</span>
                  </div>
                </div>

                {/* Main Accomplishments blocks */}
                <div className="space-y-6">
                  {exp.projects.map((proj, pIdx) => (
                    <div 
                      key={pIdx} 
                      className={`bg-white/5 border border-white/10 backdrop-blur-md rounded-xl p-5 border-l-4 ${theme === 'orange' ? 'border-l-orange-500' : 'border-l-cyan-500'} hover:bg-white/10 transition-colors shadow-md`}
                    >
                      <h4 className="text-sm font-semibold text-white mb-2">{proj.title}</h4>
                      <p className="text-xs text-slate-350 leading-relaxed font-sans">{proj.details}</p>
                    </div>
                  ))}

                  {/* Responsibilities list per group */}
                  {exp.tasksGroup.map((grp, gIdx) => (
                    <div key={gIdx} className="space-y-3">
                      <h5 className="font-mono text-[10px] text-slate-500 tracking-widest uppercase flex items-center gap-2">
                        {grp.title}
                        <span className="flex-1 h-px bg-slate-900/50"></span>
                      </h5>
                      
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {grp.items.map((item, iIdx) => (
                          <li key={iIdx} className="flex gap-2.5 text-xs text-slate-400 font-sans leading-normal">
                            <span className={`${theme === 'orange' ? 'text-orange-400' : 'text-cyan-400'} font-mono mt-0.5 select-none`}>▸</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}

                  {/* Custom fields: equipment/brands/areas tags */}
                  {(exp.equipments || exp.brands || exp.areas) && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 mt-4 border-t border-white/10">
                      {/* Equipments */}
                      {exp.equipments && (
                        <div>
                          <span className="text-[10px] font-mono text-slate-500 uppercase block tracking-wider mb-2">{t.equipmentsTitle}</span>
                          <div className="flex flex-wrap gap-1.5">
                            {exp.equipments.map((eq, eIdx) => (
                              <span key={eIdx} className="px-2 py-1 bg-white/5 text-slate-300 text-[10px] rounded-lg border border-white/10 backdrop-blur-sm">{eq}</span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Brands */}
                      {exp.brands && (
                        <div>
                          <span className="text-[10px] font-mono text-slate-500 uppercase block tracking-wider mb-2">{t.brandsTitle}</span>
                          <div className="flex flex-wrap gap-1.5">
                            {exp.brands.map((br, bIdx) => (
                              <span key={bIdx} className="px-2 py-1 bg-white/5 text-slate-300 text-[10px] rounded-lg border border-white/10 backdrop-blur-sm">{br}</span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Process Areas */}
                      {exp.areas && (
                        <div>
                          <span className="text-[10px] font-mono text-slate-500 uppercase block tracking-wider mb-2">{t.projectFocusTitle}</span>
                          <div className="flex flex-wrap gap-1.5">
                            {exp.areas.map((ar, aIdx) => (
                              <span key={aIdx} className={`px-2 py-1 ${theme === 'orange' ? 'bg-orange-950/20 text-orange-300 border-orange-500/20' : 'bg-cyan-950/20 text-cyan-300 border-cyan-500/20'} text-[10px] rounded-lg border backdrop-blur-sm`}>{ar}</span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── MECHANICAL SOFTWARE PROFICIENCY ── */}
        <section id="software" className="scroll-mt-24">
          <div className="flex items-center gap-4 mb-4">
            <span className={`text-xs font-mono font-bold uppercase tracking-widest ${c.textAccent}`}>06</span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white uppercase">{t.swTitle}</h2>
            <div className="flex-1 h-px bg-slate-800/60"></div>
          </div>
          <p className="text-slate-500 text-xs font-mono uppercase tracking-wide mb-10">{t.swSub}</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SoftwareSkillsList.map((sw, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between items-baseline font-mono text-xs">
                  <span className="text-slate-300 font-semibold">{sw.name}</span>
                  <span className={`text-[10px] ${theme === 'orange' ? 'text-orange-400' : 'text-cyan-400'}`}>{sw.level}</span>
                </div>
                {/* Numerical progress indication bar */}
                <div className="h-1.5 w-full bg-slate-900 rounded overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-1000 ${
                      theme === 'orange' 
                        ? 'bg-gradient-to-r from-orange-600 to-amber-500' 
                        : 'bg-gradient-to-r from-cyan-600 to-teal-400'
                    }`}
                    style={{ width: `${sw.levelValue}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── EDUCATION & INTERNSHIPS SECTOR ── */}
        <section id="education" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Universities column */}
          <div className="lg:col-span-7 space-y-10">
            <div className="flex items-center gap-4 mb-4">
              <span className={`text-xs font-mono font-bold uppercase tracking-widest ${c.textAccent}`}>07</span>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white uppercase">{t.eduTitle}</h2>
              <div className="flex-1 h-px bg-slate-800/60"></div>
            </div>

            <div className="space-y-8">
              {Internships.slice(0, 1).map((edu, idx) => ( // Placeholder styling representation for Academic Degrees
                <div key={idx} className={`${c.cardBg} rounded-2xl p-6 space-y-4 shadow-xl`}>
                  <div className="flex justify-between items-baseline">
                    <span className="font-mono text-xs text-orange-400 font-semibold">2014 — 2019</span>
                    <span className="text-[10px] font-mono text-slate-500 uppercase">Boumerdès, Algeria</span>
                  </div>
                  
                  <div>
                    <h4 className="text-base font-bold text-white">Master's Degree in Mechanical Engineering</h4>
                    <span className={`text-xs ${theme === 'orange' ? 'text-orange-400' : 'text-cyan-400'} italic block mt-1`}>Petrochemical Machinery &amp; Refinery Engineering</span>
                  </div>

                  <p className="text-xs text-slate-350 font-mono tracking-wide leading-relaxed">
                    University of Boumerdès (FHC - Faculty of Hydrocarbons and Chemistry)
                  </p>

                  <div className="border border-white/10 bg-white/5 backdrop-blur-sm rounded-lg p-4 text-xs text-slate-350 space-y-2">
                    <span className="font-mono text-[9px] text-slate-500 uppercase block tracking-widest">{t.thesisTitle}</span>
                    <p className="leading-relaxed">
                      "ANSYS Fluent numerical modeling of gas-liquid thermal exchangers and reboilers in fractionation columns. SolidWorks stress profiling of tubular bundles."
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Internships column right */}
          <div className="lg:col-span-5 space-y-10">
            <div className="flex items-center gap-4 mb-4">
              <span className={`text-xs font-mono font-bold uppercase tracking-widest ${c.textAccent}`}>08</span>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white uppercase">{t.eduInternTitle}</h2>
              <div className="flex-1 h-px bg-slate-800/60 font-medium"></div>
            </div>

            <div className="space-y-4">
              {Internships.map((int, idx) => (
                <div key={idx} className="p-4 border border-white/10 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300 backdrop-blur-md">
                  <span className="font-mono text-[10px] text-orange-400 block mb-2">{int.period}</span>
                  <h4 className="text-sm font-semibold text-white leading-tight mb-1">{int.company}</h4>
                  <span className="text-[10px] text-slate-500 block mb-2">⌖ {int.location}</span>
                  <p className="text-xs text-slate-400 font-sans leading-relaxed">{int.description}</p>
                </div>
              ))}
            </div>
          </div>

        </section>

        {/* ── CERTIFICATES & ENDORSEMENTS ── */}
        <section id="certs" className="scroll-mt-24">
          <div className="flex items-center gap-4 mb-10">
            <span className={`text-xs font-mono font-bold uppercase tracking-widest ${c.textAccent}`}>09</span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white uppercase">{t.certsTitle}</h2>
            <div className="flex-1 h-px bg-slate-800/60 font-medium"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Certificates.map((cert, idx) => (
              <div 
                key={idx} 
                className={`border border-white/10 ${theme === 'orange' ? 'hover:border-orange-500/30' : 'hover:border-cyan-500/30'} p-5 rounded-2xl bg-white/5 backdrop-blur-md transition-all duration-300 space-y-2 shadow-lg hover:-translate-y-0.5`}
              >
                <span className="font-mono text-[10px] text-orange-400 tracking-wider block">{cert.date}</span>
                <h4 className="text-sm font-bold text-white tracking-tight leading-snug">{cert.title}</h4>
                <p className="text-xs text-slate-400 font-mono tracking-wide">{cert.issuer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── CONTACT ME FORM ── */}
        <section id="contact" className="scroll-mt-24">
          <div className="flex items-center gap-4 mb-10">
            <span className={`text-xs font-mono font-bold uppercase tracking-widest ${c.textAccent}`}>10</span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white uppercase">{t.contactBtn}</h2>
            <div className="flex-1 h-px bg-slate-800/60 font-medium"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Contact details list left */}
            <div className="lg:col-span-5 space-y-6">
              <h3 className="text-lg font-bold text-white">{t.contactMeTitle}</h3>
              <p className="text-xs text-slate-400 font-sans leading-relaxed">
                {t.contactSubtitle}
              </p>

              <div className="space-y-4 pt-4 border-t border-white/10">
                <div className="flex items-center gap-3 text-xs font-mono">
                  <Mail className="w-4 h-4 text-cyan-400" />
                  <span className="text-slate-300">krim.diyae@gmail.com</span>
                </div>
                <div className="flex items-center gap-3 text-xs font-mono">
                  <Phone className="w-4 h-4 text-orange-400" />
                  <span className="text-slate-300">+213 665 120 707</span>
                </div>
                <div className="flex items-center gap-3 text-xs font-mono">
                  <MapPin className="w-4 h-4 text-slate-500" />
                  <span className="text-slate-300">Oran / El Taref, Algeria</span>
                </div>
              </div>
            </div>

            {/* Validated form section right */}
            <div className="lg:col-span-11 p-6 lg:p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl transition-all duration-300 hover:border-white/15">
              <form onSubmit={handleContactSubmit} className="space-y-4">
                
                {/* Success alert message block */}
                <AnimatePresence>
                  {formSubmitted && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-lg p-4 text-xs font-mono tracking-wide"
                    >
                      ✓ Message Transmitted Successfully! KRIM Mohammed Diyaa Eddine will review your mechanical commissioning inquiry shortly.
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-slate-400 uppercase block tracking-wider">{t.contactNameLabel}</label>
                    <input 
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      className={`w-full bg-white/5 border border-white/10 backdrop-blur-sm text-xs px-4 py-3 rounded-lg text-slate-200 focus:outline-none ${theme === 'orange' ? 'focus:border-orange-500' : 'focus:border-cyan-500'} transition-all`}
                      placeholder="e.g. John Doe / SARPI Procurement"
                    />
                  </div>

                  {/* Email field */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-slate-400 uppercase block tracking-wider">{t.contactEmailLabel}</label>
                    <input 
                      type="email"
                      required
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      className={`w-full bg-white/5 border border-white/10 backdrop-blur-sm text-xs px-4 py-3 rounded-lg text-slate-200 focus:outline-none ${theme === 'orange' ? 'focus:border-orange-500' : 'focus:border-cyan-500'} transition-all`}
                      placeholder="e.g. procurement@sarpi.dz"
                    />
                  </div>
                </div>

                {/* Message text area */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-slate-400 uppercase block tracking-wider">{t.contactMsgLabel}</label>
                  <textarea 
                    rows={4}
                    required
                    value={contactMsg}
                    onChange={(e) => setContactMsg(e.target.value)}
                    className={`w-full bg-white/5 border border-white/10 backdrop-blur-sm text-xs px-4 py-3 rounded-lg text-slate-200 focus:outline-none ${theme === 'orange' ? 'focus:border-orange-500' : 'focus:border-cyan-500'} transition-all resize-none`}
                    placeholder="Provide details about your project erection stages, alignment tasks, or site methods..."
                  ></textarea>
                </div>

                <div className="pt-2">
                  <button 
                    type="submit"
                    className={`w-full md:w-auto px-6 py-3 rounded-lg font-mono text-xs tracking-wider uppercase font-semibold transition-all duration-300 border cursor-pointer ${c.accentBtn} ${c.glow}`}
                  >
                    {t.contactSendBtn}
                  </button>
                </div>

              </form>
            </div>

          </div>
        </section>

      </main>

      {/* ── FOOTER SIGNATURE ── */}
      <footer className="border-t border-white/10 bg-slate-950/20 backdrop-blur-xl py-12 px-6 mt-24">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-slate-500">
          <div>
            <span className="font-bold text-slate-400 block text-sm">KRIM Mohammed Diyaa Eddine</span>
            <span className="font-mono text-[10px] tracking-wide block mt-1">Refinery, Petrochemical, &amp; Potable Water Desalination Commissioning Supervisor</span>
          </div>

          <div className="flex gap-6 font-mono text-[10px] tracking-wide">
            <a href="#about" className="hover:text-white transition-colors">{t.navAbout}</a>
            <a href="#skills" className="hover:text-white transition-colors">{t.navSkills}</a>
            <a href="#experience" className="hover:text-white transition-colors">{t.navExperience}</a>
            <a href="#lab3d" className="hover:text-white transition-colors">{t.navLab}</a>
          </div>

          <div className="text-right">
            <span>&copy; {new Date().getFullYear()} · Oran, Algeria · All rights reserved</span>
          </div>
        </div>
      </footer>

    </div>
  );
}

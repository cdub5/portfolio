
import React, { useState, useEffect } from 'react';
import Scene from './components/Scene';
import { translations } from './translations';
import { Language } from './types';
import { 
  ChevronDown, Globe, Code, Rocket, 
  FileDown, MapPin, Terminal, Brain, 
  Palette, Target, GraduationCap, Briefcase,
  Layers, ExternalLink, Mail, Smartphone,
  Server, Zap, Eye, Package, CheckCircle2, X
} from 'lucide-react';

const BrandIcon = ({ name, color }: { name: string, color?: string }) => {
  // Map special cases to correct simpleicons.org slugs
  const iconMap: Record<string, string> = {
    'amazon aws': 'amazonaws',
    'aws': 'amazonaws',
    'react native': 'react',
    'swiftui': 'swift',
    'openai': 'openai',
    'next.js': 'nextdotjs',
    'three.js': 'threedotjs',
    'node.js': 'nodedotjs',
    'tailwind css': 'tailwindcss',
    'google gemini': 'google',
    'machine learning': 'pytorch',
    'apprentissage automatique': 'pytorch',
    'adobe photoshop': 'adobephotoshop',
    'adobe illustrator': 'adobeillustrator',
    'adobe after effects': 'adobeaftereffects',
    'premiere pro': 'adobepremierepro',
    'google ads': 'googleads',
    'google analytics': 'googleanalytics',
    'microsoft excel': 'microsoftexcel',
    'scikit-learn': 'scikitlearn',
    'opencv': 'opencv',
    'canva': 'canva',
    'blender': 'blender',
    'meta': 'meta',
    'postgresql': 'postgresql',
  };
  
  const normalizedName = name.toLowerCase().trim();
  let slug = iconMap[normalizedName];
  
  if (!slug) {
    // Auto-generate slug from name
    slug = normalizedName
      .replace(/\s+/g, '')
      .replace('.js', 'dotjs')
      .replace(/^adobe\s*/, 'adobe')
      .replace(/^microsoft\s*/, 'microsoft')
      .replace(/^google\s*/, 'google')
      .replace(/\s*adobe\s*/g, '')
      .replace(/\s*microsoft\s*/g, '')
      .replace(/\s*google\s*/g, '');
    
    // Handle specific Adobe products
    if (normalizedName.includes('photoshop')) {
      slug = 'adobephotoshop';
    } else if (normalizedName.includes('illustrator')) {
      slug = 'adobeillustrator';
    } else if (normalizedName.includes('after effects') || normalizedName.includes('aftereffects')) {
      slug = 'adobeaftereffects';
    } else if (normalizedName.includes('premiere')) {
      slug = 'adobepremierepro';
    }
  }
  
  return (
    <img 
      src={`https://cdn.simpleicons.org/${slug}/${color || '666'}`} 
      alt={name}
      className="w-4 h-4 grayscale group-hover:grayscale-0 transition-all duration-300"
      loading="lazy"
      onError={(e) => {
        const img = e.target as HTMLImageElement;
        // Try without color parameter first
        if (img.src.includes(color || '666')) {
          img.src = `https://cdn.simpleicons.org/${slug}`;
        } else {
          // If still fails, try alternative slug formats
          const altSlug = slug.replace('adobe', '').replace('microsoft', '').replace('google', '');
          if (altSlug !== slug) {
            img.src = `https://cdn.simpleicons.org/${altSlug}/${color || '666'}`;
          } else {
            // Last resort: hide the broken image
            img.style.display = 'none';
          }
        }
      }}
    />
  );
};

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('EN');
  const [scrolled, setScrolled] = useState(false);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const t = translations[lang];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = videoModalOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [videoModalOpen]);

  const toggleLang = () => setLang(prev => prev === 'EN' ? 'FR' : 'EN');

  const handleDownloadCV = () => {
    const link = document.createElement('a');
    link.href = '/CV.pdf';
    link.download = 'Carl-Frédéric-Dubois-CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getCategoryIcon = (index: number) => {
    switch(index) {
      case 0: return <Code size={20} />;
      case 1: return <Brain size={24} />;
      case 2: return <Palette size={24} />;
      case 3: return <Target size={24} />;
      default: return <Terminal size={24} />;
    }
  };

  // Specialized icons for the "What I Do" / Overview section
  const getRoleIcon = (index: number) => {
    const iconProps = { size: 20, className: "text-cyan-400 group-hover:scale-110 transition-transform duration-300" };
    switch(index) {
      case 0: return <Globe {...iconProps} />;       // Web Developer
      case 1: return <Server {...iconProps} />;      // Backend Developer
      case 2: return <Layers {...iconProps} />;      // App Developer
      case 3: return <Eye {...iconProps} />;         // Computer Vision Engineer
      case 4: return <Brain {...iconProps} />;       // AI Specialist
      case 5: return <Zap {...iconProps} />;         // Automation Expert
      default: return <Code {...iconProps} />;
    }
  };

  // Specialized icons for projects
  const getProjectIcon = (index: number) => {
    const iconProps = { size: 18, className: "text-white" };
    switch(index) {
      case 0: return <Smartphone {...iconProps} />; // Hoopify
      case 1: return <Package {...iconProps} />;    // Olitrude
      case 2: return <Eye {...iconProps} />;        // Machine Vision
      default: return <ExternalLink {...iconProps} />;
    }
  };

  const roleTools = [
    ["React", "Next.js", "Tailwind CSS", "Three.js"],
    ["Node.js", "PostgreSQL", "Supabase", "AWS"],
    ["Swift", "React Native", "Android", "Firebase", "Apple", "SwiftUI", "Xcode"],
    ["Python", "YOLO", "OpenCV", "PyTorch"],
    ["Google Gemini", "OpenAI", "Anthropic", "PyTorch", "Machine Learning"],
    ["Python", "Zapier", "Puppeteer", "Selenium"]
  ];

  const techStack = [
    ["Swift", "React", "Node.js", "Amazon AWS", "PostgreSQL"],
    ["PyTorch", "OpenCV", "TensorFlow", "Scikit-Learn"],
    ["Adobe Photoshop", "Adobe Illustrator", "Blender", "Canva", "Adobe After Effects"],
    ["Google Ads", "Meta", "Google Analytics", "Microsoft Excel"]
  ];

  const academicKeywords = ['uqam', 'bishop', 'brebeuf', 'brébeuf', 'school', 'university', 'baccalauréat', 'bachelor', 'dec', 'diplôme', 'diploma'];
  
  const academicItems = t.experience.items.filter(item => 
    academicKeywords.some(kw => 
      item.role.toLowerCase().includes(kw) || 
      item.company.toLowerCase().includes(kw)
    )
  );
  
  const careerItems = t.experience.items.filter(item => 
    !academicKeywords.some(kw => 
      item.role.toLowerCase().includes(kw) || 
      item.company.toLowerCase().includes(kw)
    )
  );

  return (
    <div className="relative w-full selection:bg-blue-500/30">
      <div className="fixed inset-0 z-0 bg-[#020617]">
        <Scene />
      </div>

      <nav className={`fixed top-0 inset-x-0 h-20 z-50 flex items-center justify-between px-6 md:px-12 transition-all duration-500 ${scrolled ? 'glass-nav border-b border-white/5 bg-black/80 py-4' : 'bg-transparent py-8'}`}>
        <div className="flex items-center gap-3 interactive group">
          <div 
            className="w-10 h-10 bg-gradient-to-br from-blue-800 to-blue-950 rounded-lg flex items-center justify-center font-black text-xl shadow-lg shadow-blue-900/30 group-hover:rotate-12 transition-transform duration-300 cursor-pointer"
            onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
          >
            C
          </div>
          <div className="flex items-center gap-4">
            <span 
              className="font-bold text-lg hidden sm:block tracking-tight uppercase group-hover:text-cyan-400 transition-colors cursor-pointer"
              onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
            >
              C.F. Dubois
            </span>
            <a 
              href="mailto:carlfdubois12@gmail.com" 
              className="p-2 rounded-full bg-blue-900/20 border border-blue-500/30 text-cyan-400 hover:text-white hover:bg-blue-600 hover:border-blue-400 shadow-[0_0_15px_rgba(6,182,212,0.2)] transition-all duration-300 flex items-center justify-center group/mail"
              title="Email me"
            >
              <Mail size={16} className="group-hover/mail:scale-110 transition-transform" />
            </a>
          </div>
        </div>
        
        <div className="flex items-center gap-4 md:gap-8 interactive">
          <div className="hidden lg:flex items-center gap-6 text-[10px] font-bold tracking-widest uppercase">
            <a href="#overview" className="group flex items-center gap-1.5 text-cyan-400/70 hover:text-white transition-all duration-300 drop-shadow-[0_0_10px_rgba(34,211,238,0.2)] hover:drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]">
              <span className="text-cyan-400 group-hover:text-white font-black transition-colors">01.</span>
              {t.overview.title}
            </a>
            <a href="#projects" className="group flex items-center gap-1.5 text-cyan-400/70 hover:text-white transition-all duration-300 drop-shadow-[0_0_10px_rgba(34,211,238,0.2)] hover:drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]">
              <span className="text-cyan-400 group-hover:text-white font-black transition-colors">02.</span>
              {t.projects.title}
            </a>
            <a href="#experience" className="group flex items-center gap-1.5 text-cyan-400/70 hover:text-white transition-all duration-300 drop-shadow-[0_0_10px_rgba(34,211,238,0.2)] hover:drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]">
              <span className="text-cyan-400 group-hover:text-white font-black transition-colors">03.</span>
              {t.experience.title}
            </a>
            <a href="#competencies" className="group flex items-center gap-1.5 text-cyan-400/70 hover:text-white transition-all duration-300 drop-shadow-[0_0_10px_rgba(34,211,238,0.2)] hover:drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]">
              <span className="text-cyan-400 group-hover:text-white font-black transition-colors">04.</span>
              {t.competencies.title}
            </a>
          </div>
          
          <div className="flex items-center gap-3">
            <button onClick={handleDownloadCV} className="px-4 py-1.5 rounded-full text-[10px] md:text-xs font-bold flex items-center gap-2 bg-blue-900/30 hover:bg-blue-800 transition-all border border-blue-500/30 group">
              <FileDown size={14} className="group-hover:animate-bounce" />
              <span className="hidden sm:inline">{t.common.downloadCV}</span>
            </button>
            <button onClick={toggleLang} className="px-4 py-1.5 rounded-full text-[10px] md:text-xs font-bold flex items-center gap-2 hover:bg-white/10 transition-all border border-white/20 bg-white/5 text-cyan-100">
              <Globe size={14} className="text-cyan-500" />
              {lang}
            </button>
          </div>
        </div>
      </nav>

      <main className="relative z-10">
        <section className="content-section flex items-center justify-center p-8 min-h-screen relative z-40 opacity-100">
          <div className="relative text-center max-w-5xl animate-hero-entrance">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 text-[18vw] font-black text-blue-700/[0.04] whitespace-nowrap select-none pointer-events-none uppercase tracking-tighter">
              Innovation
            </div>
            <h1 className="text-6xl md:text-9xl font-black mb-6 bg-clip-text text-transparent bg-gradient-to-br from-white via-blue-100 to-blue-800 tracking-tighter leading-tight filter drop-shadow-sm">
              {t.intro.name}
            </h1>
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="h-px w-12 bg-blue-800/50"></div>
              <p className="text-lg md:text-2xl font-light text-cyan-500/80 uppercase tracking-[0.4em]">
                {t.intro.role}
              </p>
              <div className="h-px w-12 bg-blue-800/50"></div>
            </div>
            <div className="flex flex-col items-center gap-4 text-gray-500 text-sm">
              <div className="px-6 py-2 glass rounded-full border border-white/10 animate-pulse text-cyan-300 font-medium interactive cursor-pointer">{t.intro.scroll}</div>
              <ChevronDown className="animate-bounce text-blue-600" />
            </div>
          </div>
        </section>

        <section id="overview" className="relative py-32 px-8 flex flex-col items-center bg-slate-950/90 border-y border-white/5 shadow-[0_0_100px_rgba(0,0,0,1)]">
          <div className="max-w-6xl w-full reveal relative z-10">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/20 text-cyan-400 text-xs font-bold uppercase tracking-widest mb-6 border border-blue-500/20">
                <Rocket size={14} /> Expertise
              </div>
              <h2 className="text-5xl md:text-7xl font-black mb-8 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent uppercase leading-tight">
                {t.overview.title}
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 interactive">
              {t.overview.roles.map((role, idx) => (
                <div key={idx} className="group relative glass-relief p-8 rounded-[2rem] border border-white/5 hover:border-cyan-500/40 hover:bg-blue-900/10 transition-all duration-500 cursor-default flex flex-col justify-between min-h-[260px]">
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-blue-950/50 flex items-center justify-center mb-4 border border-blue-500/20 group-hover:bg-blue-800 transition-all">
                      {getRoleIcon(idx)}
                    </div>
                    <h3 className="text-xl font-black text-white mb-2 group-hover:text-cyan-400 transition-colors uppercase tracking-tight">{role}</h3>
                  </div>
                  <div className="mt-4">
                    <div className="flex flex-wrap gap-3">
                      {roleTools[idx]?.map((tool, tidx) => {
                        // Translate tool names based on language
                        const translatedTool = lang === 'FR' && tool === 'Machine Learning' ? 'Apprentissage Automatique' : tool;
                        return (
                          <div key={tidx} className="flex items-center gap-2 px-2 py-1 rounded bg-white/5 border border-white/10 transition-all hover:border-cyan-500/30">
                            <BrandIcon name={tool} color="06b6d4" />
                            <span className="text-[9px] font-bold text-gray-500 group-hover:text-gray-300">{translatedTool}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="relative py-32 px-8 flex flex-col items-center bg-[#010411]">
          <div className="max-w-7xl w-full reveal relative z-10">
            <div className="text-center mb-20">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/30 text-cyan-400 text-xs font-bold uppercase tracking-widest mb-6 border border-cyan-500/20">
                <Layers size={14} /> Portfolio
              </div>
              <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter bg-gradient-to-r from-white via-cyan-400 to-blue-600 bg-clip-text text-transparent leading-none mb-4 italic">
                {t.projects.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 interactive">
              {t.projects.items.map((project, idx) => {
                const handleClick = () => {
                  if (idx === 0) {
                    window.open('https://apps.apple.com/ca/app/hoopify/id6748362539', '_blank');
                  } else if (idx === 1) {
                    window.open('https://olitrude.ca', '_blank');
                  } else if (idx === 2) {
                    setVideoModalOpen(true);
                  }
                };

                const isClickable = idx === 0 || idx === 1 || idx === 2;

                return (
                <div 
                  key={idx} 
                  className={`group relative overflow-hidden rounded-[2.5rem] bg-slate-900/40 border border-white/5 hover:border-cyan-500/50 transition-all duration-700 flex flex-col min-h-[600px] ${isClickable ? 'cursor-pointer' : ''}`}
                  onClick={isClickable ? handleClick : undefined}
                >
                  {/* Image/Video Container */}
                  <div className={`relative h-64 overflow-hidden bg-black ${idx === 0 || idx === 1 ? 'p-8' : ''}`}>
                    <div className="absolute inset-0 bg-blue-900/20 z-10 mix-blend-multiply transition-opacity group-hover:opacity-0 pointer-events-none"></div>
                    {project.image.endsWith('.mp4') || project.image.endsWith('.webm') ? (
                      <video 
                        src={project.image} 
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload="auto"
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                      />
                    ) : (
                      <img 
                        src={project.image} 
                        alt={project.title} 
                        className={`w-full h-full transition-transform duration-1000 group-hover:scale-110 ${idx === 0 || idx === 1 ? 'object-contain' : 'object-cover'}`}
                      />
                    )}
                    <div className="absolute top-6 right-6 z-20">
                      <div className="p-2 rounded-full bg-black/50 backdrop-blur-md border border-white/10 text-white hover:bg-cyan-600 transition-colors">
                        {getProjectIcon(idx)}
                      </div>
                    </div>
                  </div>

                  {/* Content Container */}
                  <div className="p-8 flex-grow flex flex-col">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.map((t, tidx) => (
                        <span key={tidx} className="text-[10px] font-black uppercase tracking-wider text-cyan-500 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">{t}</span>
                      ))}
                    </div>
                    <h3 className="text-3xl font-black text-white mb-2 group-hover:text-cyan-400 transition-colors uppercase tracking-tight italic">
                      {project.title}
                    </h3>
                    <p className="text-[10px] font-bold text-blue-500 uppercase tracking-widest mb-4">
                      {project.role}
                    </p>
                    <p className="text-gray-400 text-sm leading-relaxed mb-6">
                      {project.description}
                    </p>
                    
                    {/* NEW: Tasks Section */}
                    <div className="mt-auto space-y-3 pt-6 border-t border-white/5">
                      <div className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] mb-2">Accomplished Tasks</div>
                      <div className="space-y-2">
                        {project.tasks?.map((task, tidx) => (
                          <div key={tidx} className="flex items-start gap-3 group/task">
                            <CheckCircle2 size={14} className="mt-0.5 text-cyan-500 shrink-0 opacity-40 group-hover/task:opacity-100 transition-opacity" />
                            <span className="text-xs text-gray-400 leading-tight group-hover/task:text-gray-200 transition-colors italic">
                              {task}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="experience" className="relative py-24 px-8 flex flex-col items-center bg-[#020617]">
          <div className="max-w-7xl w-full reveal relative">
            <div className="text-center mb-20">
               <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter bg-gradient-to-b from-white to-blue-600 bg-clip-text text-transparent leading-none mb-4">
                 {t.experience.title}
               </h2>
               <div className="w-24 h-1 bg-cyan-600 mx-auto rounded-full"></div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 interactive relative">
              <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-white/5 via-blue-900/30 to-white/5"></div>

              {/* LEFT COLUMN: ACADEMIC */}
              <div className="space-y-8">
                <div className="flex items-center gap-4 mb-10 pb-4 border-b border-white/5">
                  <div className="p-3 rounded-xl bg-blue-900/20 text-cyan-500">
                    <GraduationCap size={28} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-white uppercase tracking-tighter">{lang === 'EN' ? 'Academic Journey' : 'Parcours Académique'}</h3>
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Degrees & Institutions</p>
                  </div>
                </div>
                
                {academicItems.map((item, idx) => (
                  <div key={idx} className="group relative glass-elevated p-8 rounded-[2rem] border border-white/5 hover:border-cyan-500/40 hover:bg-blue-950/5 transition-all duration-500 shadow-xl flex flex-col">
                    <div className="flex items-center justify-between gap-4 mb-4">
                      <div className="flex items-center gap-1.5 text-gray-500 text-[10px] uppercase font-bold">
                        <MapPin size={12} className="text-blue-900" /> {item.company.includes("Bishop") ? 'Sherbrooke' : 'MTL'}
                      </div>
                    </div>
                    <h3 className="text-xl font-black text-white mb-1 group-hover:text-cyan-400 transition-colors uppercase tracking-tight">{item.role}</h3>
                    <p className="text-sm font-bold text-blue-700 uppercase tracking-widest mb-6">{item.company}</p>
                    <div className="space-y-2">
                      {item.tasks.map((task, tidx) => (
                        <div key={tidx} className="flex items-start gap-3 group/task">
                          <div className="mt-1 p-0.5 rounded-sm bg-blue-900/20 text-cyan-600 group-hover/task:bg-cyan-600 group-hover/task:text-white transition-all"><Code size={10} /></div>
                          <span className="text-xs text-gray-400 group-hover/task:text-gray-200 transition-colors">{task}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* RIGHT COLUMN: CAREER */}
              <div className="space-y-8">
                <div className="flex items-center gap-4 mb-10 pb-4 border-b border-white/5">
                  <div className="p-3 rounded-xl bg-blue-900/20 text-cyan-500">
                    <Briefcase size={28} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-white uppercase tracking-tighter">{lang === 'EN' ? 'Career Path' : 'Parcours Professionnel'}</h3>
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Impact & Execution</p>
                  </div>
                </div>

                {careerItems.map((item, idx) => (
                  <div key={idx} className="group relative glass-elevated p-8 rounded-[2rem] border border-white/5 hover:border-cyan-500/40 hover:bg-blue-950/5 transition-all duration-500 shadow-xl flex flex-col">
                    <div className="flex items-center justify-between gap-4 mb-4">
                      <div className="flex items-center gap-1.5 text-gray-500 text-[10px] uppercase font-bold">
                        <MapPin size={12} className="text-blue-900" /> MTL
                      </div>
                    </div>
                    <h3 className="text-xl font-black text-white mb-1 group-hover:text-cyan-400 transition-colors uppercase tracking-tight">{item.role}</h3>
                    <p className="text-sm font-bold text-blue-700 uppercase tracking-widest mb-6">{item.company}</p>
                    <div className="space-y-2">
                      {item.tasks.map((task, tidx) => (
                        <div key={tidx} className="flex items-start gap-3 group/task">
                          <div className="mt-1 p-0.5 rounded-sm bg-blue-900/20 text-cyan-600 group-hover/task:bg-cyan-600 group-hover/task:text-white transition-all"><Code size={10} /></div>
                          <span className="text-xs text-gray-400 group-hover/task:text-gray-200 transition-colors">{task}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="competencies" className="relative py-32 px-8 flex flex-col items-center bg-[#020617]">
          <div className="max-w-7xl w-full reveal">
            <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
              <div className="max-w-2xl">
                <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-[0.8] mb-6 filter drop-shadow-md">{t.competencies.title}</h2>
                <p className="text-cyan-600/60 uppercase tracking-[0.3em] font-medium text-sm">Tech & Creative Ecosystem</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 interactive">
              {t.competencies.categories.map((cat, idx) => (
                <div key={idx} className="glass-pedestal p-8 rounded-[2rem] flex flex-col group border-t border-white/10 bg-slate-900/40 hover:bg-slate-800/40 transition-all duration-700 relative overflow-hidden shadow-2xl min-h-[460px]">
                  <div className="mb-6 p-3 w-fit rounded-xl bg-white/5 text-cyan-500 group-hover:bg-blue-800 group-hover:text-white transition-all shadow-inner">
                    {getCategoryIcon(idx)}
                  </div>
                  <h3 className="text-xl font-black mb-6 text-white group-hover:text-cyan-500 transition-colors uppercase tracking-wide">{cat.name}</h3>
                  <div className="space-y-3 flex-grow">
                    {cat.skills.map((skill, sidx) => (
                      <div key={sidx} className="flex items-center justify-between text-gray-400 border-b border-white/5 pb-1.5 group-hover:border-white/10 transition-all">
                        <span className="text-xs font-medium tracking-tight group-hover:text-gray-200">{skill}</span>
                        <div className="w-1 h-1 rounded-full bg-blue-950 group-hover:bg-cyan-500 transition-colors"></div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-8 pt-6 border-t border-white/5 flex flex-wrap gap-3">
                    {techStack[idx].map((logo, lidx) => (
                      <div key={lidx} title={logo} className="p-1.5 rounded bg-white/5 hover:bg-white/10 transition-colors">
                        <BrandIcon name={logo} color="fff" />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <footer className="py-24 bg-black relative overflow-hidden border-t border-white/5">
           <div className="container mx-auto px-8 flex flex-col items-center gap-12">
              <div className="text-4xl font-black tracking-tighter uppercase text-white/10 select-none">CD.PORTFOLIO</div>
              <p className="text-gray-600 text-[10px] font-mono tracking-[0.3em] uppercase opacity-40">CARL-FRÉDÉRIC DUBOIS © 2026</p>
           </div>
        </footer>
      </main>

      {/* Full video modal */}
      {videoModalOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
          onClick={() => setVideoModalOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <video
              src="/machine-vision-analytics-video.mp4"
              controls
              autoPlay
              playsInline
              className="w-full h-auto max-h-[85vh] rounded-lg shadow-2xl"
            />
            <button
              onClick={() => setVideoModalOpen(false)}
              className="absolute top-3 right-3 p-2 rounded-full bg-black/60 hover:bg-black/80 text-white transition-colors z-10"
              aria-label="Close"
            >
              <X size={22} />
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes hero-entrance {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-hero-entrance {
          animation: hero-entrance 1.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          opacity: 0;
        }
        html { scroll-behavior: smooth; }
        .glass-nav { background: rgba(0, 0, 0, 0.85); backdrop-filter: blur(16px); }
        .glass-relief { background: rgba(255, 255, 255, 0.02); backdrop-filter: blur(20px); box-shadow: inset 0 1px 1px rgba(255,255,255,0.05), 0 20px 40px rgba(0,0,0,0.4); }
        .glass-elevated { background: rgba(255, 255, 255, 0.015); backdrop-filter: blur(30px); box-shadow: 0 30px 60px rgba(0,0,0,0.8), inset 0 0 20px rgba(255,255,255,0.02); }
        .glass-pedestal { background: linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%); backdrop-filter: blur(10px); }
        .reveal { opacity: 0; transform: translateY(30px) scale(0.98); transition: all 1s cubic-bezier(0.16, 1, 0.3, 1); }
        .reveal.active { opacity: 1; transform: translateY(0) scale(1); }
        @supports (view-timeline: --section) {
          .reveal { animation: reveal-anim linear both; animation-timeline: view(); animation-range: entry 10% cover 30%; }
        }
        @keyframes reveal-anim {
          from { opacity: 0; transform: translateY(50px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </div>
  );
};

export default App;

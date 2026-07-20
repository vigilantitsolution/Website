import { ZONES_DATA } from "./zonesData";
import React, { useState } from "react";
import * as Icons from "lucide-react";
import { GeneratedLayout } from "./gemini";
import FeatureOdometer from "../components/FeatureOdometer";

const resolveDirectImageUrl = (url: string) => {
  if (!url) return "";
  const driveRegex = /(?:drive\.google\.com\/(?:file\/d\/|open\?id=)|docs\.google\.com\/file\/d\/)([a-zA-Z0-9_-]+)/;
  const driveMatch = url.match(driveRegex);
  if (driveMatch) {
    const fileId = driveMatch[1];
    return `https://drive.google.com/thumbnail?id=${fileId}&sz=w2000`;
  }
  return url;
};

const getTypographyStyles = (comp: any, globalLayout?: any) => {
  const globalFont = globalLayout?.typographySettings?.fontFamily || "Outfit";
  const globalTransform = globalLayout?.typographySettings?.textTransform || "normal-case";
  const globalSpacing = globalLayout?.typographySettings?.letterSpacing || "tracking-wide";
  const globalShadow = globalLayout?.typographySettings?.textShadow || "none";
  const globalAnimation = globalLayout?.typographySettings?.textAnimation || "none";

  const font = comp?.fontFamily || globalFont;
  const transform = comp?.textTransform || globalTransform;
  const spacing = comp?.letterSpacing || globalSpacing;
  const shadow = comp?.textShadow || globalShadow;
  const animation = comp?.textAnimation || globalAnimation;

  const style: React.CSSProperties = {};
  
  const fontStackMap: Record<string, string> = {
    "Outfit": '"Outfit", sans-serif',
    "Inter": '"Inter", sans-serif',
    "Sora": '"Sora", sans-serif',
    "Plus Jakarta Sans": '"Plus Jakarta Sans", sans-serif',
    "Space Grotesk": '"Space Grotesk", sans-serif',
    "Syne": '"Syne", sans-serif',
    "Unbounded": '"Unbounded", sans-serif',
    "Orbitron": '"Orbitron", sans-serif',
    "Syncopate": '"Syncopate", sans-serif',
    "Michroma": '"Michroma", sans-serif',
    "Share Tech Mono": '"Share Tech Mono", monospace',
    "Space Mono": '"Space Mono", monospace',
    "Lexend Deca": '"Lexend Deca", sans-serif'
  };

  const resolvedFontStack = fontStackMap[font] || `"${font}", sans-serif`;
  style.fontFamily = resolvedFontStack;
  (style as any)["--font-heading"] = resolvedFontStack;

  if (shadow === "glowing-cyan") {
    style.textShadow = "0 0 10px rgba(6, 182, 212, 0.6), 0 0 20px rgba(6, 182, 212, 0.3)";
  } else if (shadow === "glowing-pink") {
    style.textShadow = "0 0 10px rgba(236, 72, 153, 0.6), 0 0 20px rgba(236, 72, 153, 0.3)";
  } else if (shadow === "neon-amber") {
    style.textShadow = "0 0 10px rgba(245, 158, 11, 0.6), 0 0 20px rgba(245, 158, 11, 0.3)";
  } else if (shadow === "subtle-cyan") {
    style.textShadow = "0 0 5px rgba(6, 182, 212, 0.3)";
  } else if (shadow === "soft-shadow") {
    style.textShadow = "2px 2px 4px rgba(0, 0, 0, 0.5)";
  }

  let className = "";
  
  if (transform === "uppercase") className += " uppercase";
  else if (transform === "lowercase") className += " lowercase";
  else if (transform === "normal-case") className += " normal-case";
  else if (transform === "capitalize") className += " capitalize";

  if (spacing === "tracking-normal") className += " tracking-normal";
  else if (spacing === "tracking-wide") className += " tracking-wide";
  else if (spacing === "tracking-wider") className += " tracking-wider";
  else if (spacing === "tracking-widest") className += " tracking-widest";

  if (animation === "subtle-pulse") className += " animate-pulse-typography";
  else if (animation === "cyber-flicker") className += " animate-flicker-typography";
  else if (animation === "typewriting") className += " animate-typewriter-typography";
  else if (animation === "slide-up-fade") className += " animate-slide-up-fade-typography";

  return { style, className };
};

export const TypoElement = ({ 
  comp, 
  globalLayout, 
  as: Element = "div", 
  className = "", 
  children,
  ...props 
}: { 
  comp: any; 
  globalLayout?: any; 
  as?: any; 
  className?: string; 
  children?: React.ReactNode;
  [key: string]: any;
}) => {
  const typo = getTypographyStyles(comp, globalLayout);
  
  let cleanedClassName = className
    .replace(/\bfont-orbitron\b/g, "")
    .replace(/\buppercase\b/g, "")
    .replace(/\btracking-widest\b/g, "")
    .replace(/\btracking-wider\b/g, "")
    .replace(/\btracking-wide\b/g, "")
    .replace(/\btracking-normal\b/g, "");

  return (
    <Element
      className={`${cleanedClassName} ${typo.className}`}
      style={{ ...typo.style, ...props.style }}
      {...props}
    >
      {children}
    </Element>
  );
};


// Futuristic Image loader wrapper (glowing skeletons / status)
export function FuturisticImage({ src, alt, className, style, onError, ...props }: any) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  React.useEffect(() => {
    setLoaded(false);
    setError(false);
  }, [src]);

  return (
    <div className="relative w-full h-full overflow-hidden flex items-center justify-center min-h-[80px] bg-slate-950/20 rounded-xl">
      {!loaded && !error && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/60 backdrop-blur-[2px] z-10 font-orbitron border border-white/5 rounded-xl">
          <div className="w-5 h-5 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin shadow-[0_0_8px_rgba(6,182,212,0.4)]" />
          <span className="text-[7px] font-bold text-cyan-300 uppercase tracking-widest animate-pulse">
            Preparing A better view...
          </span>
        </div>
      )}
      {error && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-black/50 z-10 font-orbitron text-[8px] text-gray-500">
          ⚠️ Image Load Failed
        </div>
      )}
      <img
        src={src}
        alt={alt}
        className={`${className} transition-opacity duration-300 ${loaded ? "opacity-100" : "opacity-0"}`}
        style={style}
        onLoad={() => setLoaded(true)}
        onError={(e) => {
          setError(true);
          if (onError) onError(e);
        }}
        referrerPolicy="no-referrer"
        {...props}
      />
    </div>
  );
}

// Helper to resolve Lucide icons dynamically from text labels
const DynamicIcon = ({ name, className }: { name: string; className?: string }) => {
  // Map friendly names to actual Lucide component names
  const keyMap: Record<string, keyof typeof Icons> = {
    activity: "Activity",
    shield: "Shield",
    database: "Database",
    cpu: "Cpu",
    terminal: "Terminal",
    glob: "Globe",
    globe: "Globe",
    server: "Server",
    harddrive: "HardDrive",
    lock: "Lock",
    key: "Key",
    wifi: "Wifi",
  };

  const normalizedName = keyMap[name.toLowerCase()] || "HelpCircle";
  const IconComponent = (Icons[normalizedName] as React.ComponentType<{ className?: string }>) || Icons.HelpCircle;
  return <IconComponent className={className} />;
};

// Accent border color utility helper
const getAccentClasses = (accent: "cyan" | "pink" | "amber" | "green") => {
  switch (accent) {
    case "cyan":
      return {
        border: "border-cyan-400/20 hover:border-cyan-400/50",
        text: "text-cyan-400",
        bg: "bg-cyan-500/10",
        shadow: "shadow-[0_0_15px_rgba(34,211,238,0.15)]",
        badge: "bg-cyan-500/10 text-cyan-400 border border-cyan-400/30",
        button: "bg-cyan-900/40 hover:bg-cyan-500/30 text-cyan-300 border-cyan-500/50 hover:shadow-[0_0_15px_rgba(6,182,212,0.3)]",
      };
    case "pink":
      return {
        border: "border-pink-500/20 hover:border-pink-500/50",
        text: "text-pink-500",
        bg: "bg-pink-500/10",
        shadow: "shadow-[0_0_15px_rgba(236,72,153,0.15)]",
        badge: "bg-pink-500/10 text-pink-400 border border-pink-500/30",
        button: "bg-pink-900/40 hover:bg-pink-500/30 text-pink-300 border-pink-500/50 hover:shadow-[0_0_15px_rgba(236,72,153,0.3)]",
      };
    case "amber":
      return {
        border: "border-amber-500/20 hover:border-amber-500/50",
        text: "text-amber-500",
        bg: "bg-amber-500/10",
        shadow: "shadow-[0_0_15px_rgba(245,158,11,0.15)]",
        badge: "bg-amber-500/10 text-amber-400 border border-amber-500/30",
        button: "bg-amber-900/40 hover:bg-amber-500/30 text-amber-300 border-amber-500/50 hover:shadow-[0_0_15px_rgba(245,158,11,0.3)]",
      };
    case "green":
      return {
        border: "border-emerald-400/20 hover:border-emerald-400/50",
        text: "text-emerald-400",
        bg: "bg-emerald-500/10",
        shadow: "shadow-[0_0_15px_rgba(52,211,153,0.15)]",
        badge: "bg-emerald-500/10 text-emerald-400 border border-emerald-400/30",
        button: "bg-emerald-900/40 hover:bg-emerald-500/30 text-emerald-300 border-emerald-500/50 hover:shadow-[0_0_15px_rgba(16,185,129,0.3)]",
      };
  }
};

// Carousel Slider Component
const CarouselComponent = ({ comp, index, styles, globalLayout }: { comp: any; index: number; styles: any; globalLayout?: any }) => {
  const [activeIdx, setActiveIdx] = React.useState(0);
  const slides = comp.elements || [];

  React.useEffect(() => {
    if (slides.length <= 1) return;
    const interval = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  if (slides.length === 0) {
    return (
      <section className="glass-panel rounded-2xl p-8 mb-8 border border-white/5 text-center">
        <span className="text-xs text-gray-500 font-orbitron">CAROUSEL EMPTY</span>
      </section>
    );
  }

  const prevSlide = () => {
    setActiveIdx((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setActiveIdx((prev) => (prev + 1) % slides.length);
  };

  const currentSlide = slides[activeIdx];
  const alignClass = comp.alignText === 'center' ? 'items-center text-center mx-auto' : comp.alignText === 'right' ? 'items-end text-right ml-auto' : 'items-start text-left mr-auto';

  return (
    <section 
      key={index} 
      className={`relative glass-panel rounded-2xl overflow-hidden mb-8 border transition-all duration-300 ${styles.border} ${styles.shadow} ${comp.paddingY || ""} ${comp.maxWidth || ""} mx-auto w-full`}
    >
      {/* Slide Content Frame */}
      <div className="relative w-full h-[350px] @md:h-[450px] bg-black/90 flex flex-col justify-end p-6 @md:p-12">
        {/* Background Image / Gradient */}
        <div className="absolute inset-0 z-0">
          {currentSlide.imageUrl ? (
            <FuturisticImage 
              src={resolveDirectImageUrl(currentSlide.imageUrl)} 
              alt={currentSlide.label} 
              className={`w-full h-full ${comp.imageFit === 'contain' ? 'object-contain' : comp.imageFit === 'fill' ? 'object-fill' : 'object-cover'} animate-fade-in duration-500`}
              style={{ width: comp.imageScale || "100%", margin: "0 auto" }}
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-black via-slate-900 to-black relative overflow-hidden flex items-center justify-center">
              <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:30px_30px]" />
              <div className={`w-72 h-72 rounded-full filter blur-[80px] opacity-25 animate-pulse ${
                comp.accentColor === "cyan" ? "bg-cyan-500" :
                comp.accentColor === "pink" ? "bg-pink-500" :
                comp.accentColor === "amber" ? "bg-amber-500" : "bg-emerald-500"
              }`} />
            </div>
          )}
          {/* Ambient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent z-10" />
        </div>

        {/* Text Details */}
        <div className={`relative z-20 flex flex-col gap-2 max-w-xl ${alignClass}`}>
          {comp.badgeText && (
            <TypoElement as="span" comp={comp} globalLayout={globalLayout} className={`self-start text-[9px] font-bold px-2 py-0.5 rounded mb-2 ${styles.badge}`}>
              {comp.badgeText}
            </TypoElement>
          )}
          <TypoElement as="h2" comp={comp} globalLayout={globalLayout} className="text-xl @md:text-3xl font-extrabold text-white">
            {currentSlide.label}
          </TypoElement>
          <p className="text-xs @md:text-sm text-gray-300 leading-relaxed font-sans">
            {currentSlide.value}
          </p>

          {currentSlide.linkUrl && (
            <TypoElement as="a"
              href={currentSlide.linkUrl}
              className={`self-start mt-4 px-4 py-2 border rounded text-xs font-bold transition-all ${styles.button}`} comp={comp} globalLayout={globalLayout}
            >
              <span>ACCESS MODULE</span>
            </TypoElement>
          )}
        </div>

        {/* Arrows Controls */}
        {slides.length > 1 && (
          <>
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/60 hover:bg-black/90 border border-white/10 hover:border-white/30 text-white transition-all focus:outline-none"
            >
              <Icons.ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/60 hover:bg-black/90 border border-white/10 hover:border-white/30 text-white transition-all focus:outline-none"
            >
              <Icons.ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}

        {/* Bottom Dots Navigation */}
        {slides.length > 1 && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
            {slides.map((_: any, idx: number) => (
              <button
                key={idx}
                onClick={() => setActiveIdx(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 focus:outline-none ${
                  idx === activeIdx ? `w-6 ${
                    comp.accentColor === "cyan" ? "bg-cyan-400" :
                    comp.accentColor === "pink" ? "bg-pink-500" :
                    comp.accentColor === "amber" ? "bg-amber-500" : "bg-emerald-400"
                  }` : "w-1.5 bg-gray-600 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

// Video Embed Component
const VideoComponent = ({ comp, index, styles, globalLayout }: { comp: any; index: number; styles: any; globalLayout?: any }) => {
  const parseVideoUrl = (url: string) => {
    if (!url) return "";
    
    // YouTube Watch Url: youtube.com/watch?v=XXXX
    if (url.includes("youtube.com/watch")) {
      const parts = url.split("v=");
      if (parts.length > 1) {
        return `https://www.youtube.com/embed/${parts[1].split("&")[0]}`;
      }
    }
    // YouTube Short Url: youtu.be/XXXX
    if (url.includes("youtu.be/")) {
      const parts = url.split("youtu.be/");
      if (parts.length > 1) {
        return `https://www.youtube.com/embed/${parts[1].split("?")[0]}`;
      }
    }
    // YouTube Embed Url: youtube.com/embed/XXXX
    if (url.includes("youtube.com/embed/")) {
      return url;
    }
    
    return url;
  };

  const embeddedUrl = parseVideoUrl(comp.videoUrl || "");
  const isYoutube = embeddedUrl.includes("youtube.com/embed");
  const alignClass = comp.alignText === 'center' ? 'text-center items-center' : comp.alignText === 'right' ? 'text-right items-end' : 'text-left items-start';

  return (
    <section 
      key={index} 
      className={`glass-panel rounded-2xl border transition-all duration-300 ${styles.border} ${styles.shadow} ${comp.paddingY || "p-6 @md:p-8"} ${comp.maxWidth || ""} mx-auto w-full`}
    >
      <div className={`mb-6 flex flex-col @sm:flex-row justify-between items-start gap-4 ${alignClass}`}>
        <div className={`text-left ${comp.alignText === 'center' ? 'text-center mx-auto' : comp.alignText === 'right' ? 'text-right ml-auto' : 'text-left'}`}>
          {comp.badgeText && (
            <TypoElement as="span" className={`text-[10px] font-semibold px-2.5 py-1 rounded ${styles.badge}`} comp={comp} globalLayout={globalLayout}>
              {comp.badgeText}
            </TypoElement>
          )}
          <TypoElement as="h2" comp={comp} globalLayout={globalLayout} className="text-xl @md:text-2xl font-bold text-white mt-3">{comp.title}</TypoElement>
          <p className="text-gray-400 text-xs @md:text-sm mt-1">{comp.subtitle}</p>
        </div>
        <div className={`p-2 rounded-lg bg-black/40 border border-white/10 ${styles.text}`}>
          <Icons.Video className="w-5 h-5 animate-pulse" />
        </div>
      </div>

      <div 
        className="w-full aspect-video rounded-xl overflow-hidden border border-white/10 shadow-2xl relative bg-black/80 mx-auto"
        style={{ maxWidth: comp.imageScale || "100%" }}
      >
        {embeddedUrl ? (
          isYoutube ? (
            <iframe
              src={embeddedUrl}
              title={comp.title}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          ) : (
            <video
              src={embeddedUrl}
              controls
              playsInline
              className="w-full h-full object-cover"
            />
          )
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-gray-500">
            <Icons.Film className="w-12 h-12 mb-3 text-gray-600 animate-pulse" />
            <span className="text-xs font-orbitron">No Video URL Seeded</span>
          </div>
        )}
      </div>

      {comp.elements && comp.elements.length > 0 && (
        <div className="grid grid-cols-2 @md:grid-cols-3 gap-4 w-full mt-6 pt-6 border-t border-white/5 text-left">
          {comp.elements.map((el: any, idx: number) => (
            <div key={idx} className="flex items-center gap-3 bg-black/40 p-3 rounded-lg border border-white/5">
              <div className={`${styles.text}`}>
                <DynamicIcon name={el.icon} className="w-4 h-4" />
              </div>
              <div>
                <TypoElement as="div" comp={comp} globalLayout={globalLayout} className="text-[9px] text-gray-500">{el.label}</TypoElement>
                <div className="text-xs font-semibold text-white mt-0.5">{el.value}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

// Stateful accordion FAQ Component
const FAQComponent = ({ comp, index, styles, globalLayout }: { comp: any; index: number; styles: any; globalLayout?: any }) => {
  const [openIndex, setOpenIndex] = React.useState<number | null>(null);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  const alignClass = comp.alignText === 'center' ? 'text-center items-center' : comp.alignText === 'right' ? 'text-right items-end' : 'text-left items-start';

  return (
    <section 
      key={index} 
      className={`glass-panel rounded-2xl border transition-all duration-300 ${styles.border} ${styles.shadow} ${comp.paddingY || "p-6 @md:p-8"} ${comp.maxWidth || ""} mx-auto w-full`}
    >
      <div className={`mb-6 flex flex-col gap-2 ${alignClass}`}>
        <div className={`text-left ${comp.alignText === 'center' ? 'text-center mx-auto' : comp.alignText === 'right' ? 'text-right ml-auto' : 'text-left'}`}>
          {comp.badgeText && (
            <TypoElement as="span" className={`text-[10px] font-semibold px-2.5 py-1 rounded ${styles.badge}`} comp={comp} globalLayout={globalLayout}>
              {comp.badgeText}
            </TypoElement>
          )}
          <TypoElement as="h2" comp={comp} globalLayout={globalLayout} className="text-xl @md:text-2xl font-bold text-white mt-3">{comp.title}</TypoElement>
          <p className="text-gray-400 text-xs @md:text-sm mt-1">{comp.subtitle}</p>
        </div>
      </div>

      {comp.elements && (
        <div className="space-y-3 text-left">
          {comp.elements.map((el: any, idx: number) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`border rounded-xl transition-all duration-300 bg-black/40 overflow-hidden ${
                  isOpen ? styles.border : "border-white/5"
                }`}
              >
                <TypoElement as="button"
                  type="button"
                  onClick={() => toggle(idx)}
                  className="w-full flex justify-between items-center px-5 py-4 text-left font-semibold text-xs @md:text-sm text-white hover:bg-white/5 transition-colors focus:outline-none" comp={comp} globalLayout={globalLayout}
                >
                  <span className="flex items-center gap-3">
                    <Icons.HelpCircle className={`w-4 h-4 ${styles.text} shrink-0`} />
                    {el.label}
                  </span>
                  <Icons.ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-300 shrink-0 ${
                    isOpen ? "rotate-180" : ""
                  }`} />
                </TypoElement>
                <div
                  className={`transition-all duration-500 ease-in-out ${
                    isOpen ? "max-h-[500px] border-t border-white/5 p-5 opacity-100" : "max-h-0 opacity-0 pointer-events-none"
                  }`}
                >
                  <p className="text-xs @md:text-sm text-gray-400 leading-relaxed font-sans">
                    {el.value}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};

// Testimonials Component
const TestimonialsComponent = ({ comp, index, styles, globalLayout }: { comp: any; index: number; styles: any; globalLayout?: any }) => {
  const alignClass = comp.alignText === 'center' ? 'text-center items-center' : comp.alignText === 'right' ? 'text-right items-end' : 'text-left items-start';

  return (
    <section 
      key={index} 
      className={`mb-8 w-full ${comp.paddingY || ""} ${comp.maxWidth || ""} mx-auto text-left`}
    >
      <div className={`mb-6 flex flex-col gap-2 ${alignClass}`}>
        <div className={`text-left ${comp.alignText === 'center' ? 'text-center mx-auto' : comp.alignText === 'right' ? 'text-right ml-auto' : 'text-left'}`}>
          {comp.badgeText && (
            <TypoElement as="span" className={`text-[10px] font-semibold px-2.5 py-1 rounded ${styles.badge}`} comp={comp} globalLayout={globalLayout}>
              {comp.badgeText}
            </TypoElement>
          )}
          <TypoElement as="h2" comp={comp} globalLayout={globalLayout} className="text-xl @md:text-2xl font-bold text-white mt-3">{comp.title}</TypoElement>
          <p className="text-gray-400 text-xs @md:text-sm mt-1">{comp.subtitle}</p>
        </div>
      </div>

      {comp.elements && (
        <div className="grid grid-cols-1 @md:grid-cols-3 gap-6">
          {comp.elements.map((el: any, idx: number) => (
            <div
              key={idx}
              className={`glass-panel p-6 rounded-2xl border transition-all duration-300 flex flex-col justify-between ${styles.border} ${styles.shadow}`}
            >
              <div>
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Icons.Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <p className="text-xs @md:text-sm text-gray-300 leading-relaxed italic mb-6">
                  "{el.value}"
                </p>
              </div>

              <div className="border-t border-white/5 pt-4 mt-auto flex items-center gap-3">
                <div className={`p-2 rounded-lg ${styles.bg} ${styles.text}`}>
                  <Icons.User className="w-4 h-4" />
                </div>
                <div>
                  <TypoElement as="h4" comp={comp} globalLayout={globalLayout} className="text-xs font-bold text-white">{el.label}</TypoElement>
                  <TypoElement as="p" comp={comp} globalLayout={globalLayout} className="text-[10px] text-gray-500 mt-0.5">
                    {el.icon || "Enterprise Partner"}
                  </TypoElement>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export function renderComponent(comp: GeneratedLayout["components"][0], index: number, globalLayout?: GeneratedLayout) {
  const styles = getAccentClasses(comp.accentColor);

  switch (comp.type) {
    case "hero": {
      const alignItems = comp.alignText === 'center' ? 'items-center text-center' : comp.alignText === 'right' ? 'items-end text-right' : 'items-start text-left';
      return (
        <section key={index} className={`relative glass-panel rounded-2xl overflow-hidden transition-all duration-300 ${styles.shadow} ${comp.paddingY || "p-8 @md:p-12"} ${comp.maxWidth || ""} mx-auto w-full`}>
          <div className="absolute top-0 right-0 w-64 h-64 bg-radial from-transparent to-black/10 pointer-events-none" />
          <div className={`flex flex-col gap-4 w-full ${alignItems}`}>
            {comp.badgeText && (
              <TypoElement as="span" className={`text-xs font-semibold px-2.5 py-1 rounded ${styles.badge}`} comp={comp} globalLayout={globalLayout}>
                {comp.badgeText}
              </TypoElement>
            )}
            <TypoElement as="h1" comp={comp} globalLayout={globalLayout} className="text-3xl @md:text-5xl font-extrabold text-white">
              {comp.title}
            </TypoElement>
            <p className="text-gray-400 max-w-2xl text-sm @md:text-base leading-relaxed">
              {comp.subtitle}
            </p>
            {/* ── Feature Odometer: 108 enterprise capabilities rotating like an electric meter ── */}
            <div className="w-full mt-6">
              <FeatureOdometer isLight={globalLayout?.theme === 'light'} />
            </div>
            {comp.buttonText && (
              comp.buttonLink ? (
                <TypoElement as="a" href={comp.buttonLink} target={comp.buttonLink.startsWith('http') ? '_blank' : '_self'} rel="noopener noreferrer" className={`inline-block mt-6 px-6 py-2.5 border rounded-lg text-sm font-semibold transition-all duration-300 ${styles.button}`} comp={comp} globalLayout={globalLayout}>
                  {comp.buttonText}
                </TypoElement>
              ) : (
                <TypoElement as="button" className={`mt-6 px-6 py-2.5 border rounded-lg text-sm font-semibold transition-all duration-300 ${styles.button}`} comp={comp} globalLayout={globalLayout}>
                  {comp.buttonText}
                </TypoElement>
              )
            )}
          </div>
        </section>
      );
    }

    case "feature": {
      const alignClass = comp.alignText === 'center' ? 'text-center' : comp.alignText === 'right' ? 'text-right' : 'text-left';
      return (
        <section key={index} className={`mb-8 w-full ${comp.paddingY || ""} ${comp.maxWidth || ""} mx-auto ${alignClass}`}>
          {comp.badgeText && (
            <TypoElement as="span" comp={comp} globalLayout={globalLayout} className={`inline-block text-xs font-semibold px-2.5 py-1 rounded mb-4 ${styles.badge}`}>
              {comp.badgeText}
            </TypoElement>
          )}
          <TypoElement as="h2" comp={comp} globalLayout={globalLayout} className="text-xl @md:text-2xl font-bold text-white mb-2">{comp.title}</TypoElement>
          <p className="text-gray-400 text-sm mb-6">{comp.subtitle}</p>
          {comp.elements && (
            <div className="grid grid-cols-1 @md:grid-cols-2 gap-4 text-left">
              {comp.elements.map((el, idx) => (
                <div key={idx} className={`glass-panel p-5 rounded-xl border transition-all duration-300 ${styles.border} ${styles.shadow}`}>
                  <div className="flex items-start gap-4">
                    <div className={`p-2.5 rounded-lg ${styles.bg} ${styles.text} shrink-0`}>
                      <DynamicIcon name={el.icon} className="w-6 h-6" />
                    </div>
                    <div>
                      <TypoElement as="h4" comp={comp} globalLayout={globalLayout} className="text-sm font-semibold text-white">{el.label}</TypoElement>
                      <p className="text-xs text-gray-400 mt-1 leading-relaxed">{el.value}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      );
    }

    case "metrics": {
      const alignClass = comp.alignText === 'center' ? 'text-center' : comp.alignText === 'right' ? 'text-right' : 'text-left';
      return (
        <section key={index} className={`glass-panel rounded-2xl mb-8 border transition-all duration-300 ${styles.border} ${styles.shadow} ${comp.paddingY || "p-6 @md:p-8"} ${comp.maxWidth || ""} mx-auto w-full ${alignClass}`}>
          <div className="flex justify-between items-start mb-6">
            <div className={`${alignClass} ${comp.alignText === 'center' ? 'mx-auto' : comp.alignText === 'right' ? 'ml-auto' : ''}`}>
              {comp.badgeText && (
                <TypoElement as="span" comp={comp} globalLayout={globalLayout} className={`text-[10px] font-semibold px-2 py-0.5 rounded ${styles.badge}`}>
                  {comp.badgeText}
                </TypoElement>
              )}
              <TypoElement as="h2" comp={comp} globalLayout={globalLayout} className="text-lg font-bold text-white mt-2">{comp.title}</TypoElement>
            </div>
            {comp.alignText !== 'center' && (
              <span className="text-xs text-gray-500 font-orbitron tracking-wide">ACTIVE READOUT</span>
            )}
          </div>
          <p className="text-gray-400 text-xs mb-6 -mt-4">{comp.subtitle}</p>
          {comp.elements && (
            <div className="space-y-5 text-left">
              {comp.elements.map((el, idx) => {
                const numVal = parseInt(el.value);
                const percent = isNaN(numVal) ? 100 : Math.min(Math.max(numVal, 0), 100);
                return (
                  <div key={idx} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-semibold">
                      <TypoElement as="span" comp={comp} globalLayout={globalLayout} className="text-gray-300 flex items-center gap-1.5">
                        <DynamicIcon name={el.icon} className={`w-3.5 h-3.5 ${styles.text}`} />
                        {el.label}
                      </TypoElement>
                      <TypoElement as="span" className={`${styles.text}`} comp={comp} globalLayout={globalLayout}>{el.value}</TypoElement>
                    </div>
                    <div className="h-1.5 bg-black/60 rounded-full overflow-hidden border border-white/5">
                      <div
                        className={`h-full rounded-full transition-all duration-1000 ${
                          comp.accentColor === "cyan" ? "bg-cyan-400" :
                          comp.accentColor === "pink" ? "bg-pink-500" :
                          comp.accentColor === "amber" ? "bg-amber-500" : "bg-emerald-400"
                        }`}
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      );
    }

    case "faq":
      return <FAQComponent key={index} comp={comp} index={index} styles={styles} globalLayout={globalLayout} />;

    case "testimonials":
      return <TestimonialsComponent key={index} comp={comp} index={index} styles={styles} globalLayout={globalLayout} />;

    case "contact": {
      const alignClass = comp.alignText === 'center' ? 'text-center' : comp.alignText === 'right' ? 'text-right' : 'text-left';
      const itemsAlign = comp.alignText === 'center' ? 'justify-center' : comp.alignText === 'right' ? 'justify-end' : 'justify-start';
      return (
        <section key={index} className={`glass-panel rounded-xl mb-8 border transition-all duration-300 ${styles.border} ${comp.paddingY || "p-6"} ${comp.maxWidth || ""} mx-auto w-full ${alignClass}`}>
          <div className={`flex flex-col @sm:flex-row items-center gap-4 mb-4 ${itemsAlign}`}>
            <div className={`p-2 rounded-lg ${styles.bg} ${styles.text}`}>
              <Icons.ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <TypoElement as="h3" comp={comp} globalLayout={globalLayout} className="text-sm font-bold text-white">{comp.title}</TypoElement>
              <p className="text-xs text-gray-400">{comp.subtitle}</p>
            </div>
          </div>
          {comp.elements && (
            <div className="space-y-3 mt-4 text-left">
              {comp.elements.map((el, idx) => (
                <div key={idx} className="flex justify-between items-center bg-black/40 px-4 py-2.5 rounded border border-white/5">
                  <span className="text-xs text-gray-400 flex items-center gap-2">
                    <DynamicIcon name={el.icon} className="w-4 h-4" />
                    {el.label}
                  </span>
                  <TypoElement as="span" comp={comp} globalLayout={globalLayout} className="text-xs text-white font-semibold">{el.value}</TypoElement>
                </div>
              ))}
            </div>
          )}
          {comp.buttonText && (
            comp.buttonLink ? (
              <TypoElement as="a" href={comp.buttonLink} target={comp.buttonLink.startsWith('http') ? '_blank' : '_self'} rel="noopener noreferrer" className={`inline-block w-full mt-4 py-2 border rounded text-xs font-semibold transition-all duration-300 text-center ${styles.button}`} comp={comp} globalLayout={globalLayout}>
                {comp.buttonText}
              </TypoElement>
            ) : (
              <TypoElement as="button" className={`w-full mt-4 py-2 border rounded text-xs font-semibold transition-all duration-300 ${styles.button}`} comp={comp} globalLayout={globalLayout}>
                {comp.buttonText}
              </TypoElement>
            )
          )}
        </section>
      );
    }

    case "container": {
      const layoutClass = 
        comp.layoutType === "columns-2" ? "grid grid-cols-1 @md:grid-cols-2 gap-6" :
        comp.layoutType === "columns-3" ? "grid grid-cols-1 @md:grid-cols-3 gap-6" :
        comp.layoutType === "grid" ? "grid grid-cols-1 @sm:grid-cols-2 @lg:grid-cols-4 gap-6" :
        "flex flex-col @md:flex-row flex-wrap gap-6";
      const alignClass = comp.alignText === 'center' ? 'text-center' : comp.alignText === 'right' ? 'text-right' : 'text-left';
      const itemsAlign = comp.alignText === 'center' ? 'items-center text-center' : comp.alignText === 'right' ? 'items-end text-right' : 'items-start text-left';

      return (
        <section key={index} className={`mb-8 w-full ${comp.paddingY || ""} ${comp.maxWidth || ""} mx-auto ${alignClass}`}>
          <div className={`mb-6 flex flex-col gap-2 ${itemsAlign}`}>
            {comp.badgeText && (
              <TypoElement as="span" className={`text-[10px] font-semibold px-2.5 py-1 rounded ${styles.badge}`} comp={comp} globalLayout={globalLayout}>
                {comp.badgeText}
              </TypoElement>
            )}
            <TypoElement as="h2" comp={comp} globalLayout={globalLayout} className="text-xl @md:text-2xl font-bold text-white mt-3">{comp.title}</TypoElement>
            <p className="text-gray-400 text-xs @md:text-sm mt-1">{comp.subtitle}</p>
          </div>

          {comp.elements && (
            <div className={layoutClass}>
              {comp.elements.map((el: any, idx: number) => {
                const imgFit = comp.imageFit === 'contain' ? 'object-contain' : comp.imageFit === 'fill' ? 'object-fill' : 'object-cover';
                const imgScale = comp.imageScale || "100%";
                const cropRatio = comp.aspectRatio || "h-36";
                
                return (
                  <div
                    key={idx}
                    className={`glass-panel p-5 rounded-xl border transition-all duration-300 flex flex-col justify-between ${styles.border} ${styles.shadow} ${alignClass}`}
                  >
                    <div className={`flex flex-col ${itemsAlign} w-full`}>
                      {el.imageUrl && (
                        <div className={`w-full ${cropRatio} rounded-lg overflow-hidden border border-white/5 mb-4 relative bg-black/40`}>
                          <FuturisticImage 
                            src={resolveDirectImageUrl(el.imageUrl)} 
                            alt={el.label} 
                            className={`h-full transition-transform duration-500 hover:scale-110 ${imgFit}`}
                            style={{ width: imgScale, margin: "0 auto" }}
                            onError={(e: any) => {
                              (e.target as HTMLElement).style.display = 'none';
                            }}
                          />
                        </div>
                      )}
                      <div className="flex items-center gap-2 mb-2">
                        <div className={`p-1.5 rounded bg-white/5 ${styles.text}`}>
                          <DynamicIcon name={el.icon} className="w-4 h-4" />
                        </div>
                        <TypoElement as="h4" comp={comp} globalLayout={globalLayout} className="text-xs @md:text-sm font-semibold text-white">{el.label}</TypoElement>
                      </div>
                      <p className="text-xs text-gray-400 leading-relaxed font-sans">{el.value}</p>
                    </div>
                    {el.linkUrl && (
                      <TypoElement as="a"
                        href={el.linkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`mt-4 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 border rounded text-[10px] font-bold transition-all ${styles.button}`} comp={comp} globalLayout={globalLayout}
                      >
                        <span>EXPLORE</span>
                        <Icons.ExternalLink className="w-3 h-3" />
                      </TypoElement>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      );
    }

    case "carousel":
      return <CarouselComponent key={index} comp={comp} index={index} styles={styles} globalLayout={globalLayout} />;

    case "video":
      return <VideoComponent key={index} comp={comp} index={index} styles={styles} globalLayout={globalLayout} />;

    case "gallery": {
      const alignClass = comp.alignText === 'center' ? 'text-center' : comp.alignText === 'right' ? 'text-right' : 'text-left';
      const itemsAlign = comp.alignText === 'center' ? 'items-center text-center' : comp.alignText === 'right' ? 'items-end text-right' : 'items-start text-left';

      return (
        <section key={index} className={`mb-8 w-full ${comp.paddingY || ""} ${comp.maxWidth || ""} mx-auto ${alignClass}`}>
          <div className={`mb-6 flex flex-col gap-2 ${itemsAlign}`}>
            {comp.badgeText && (
              <TypoElement as="span" className={`text-[10px] font-semibold px-2.5 py-1 rounded ${styles.badge}`} comp={comp} globalLayout={globalLayout}>
                {comp.badgeText}
              </TypoElement>
            )}
            <TypoElement as="h2" comp={comp} globalLayout={globalLayout} className="text-xl @md:text-2xl font-bold text-white mt-3">{comp.title}</TypoElement>
            <p className="text-gray-400 text-xs @md:text-sm mt-1">{comp.subtitle}</p>
          </div>

          {comp.elements && (
            <div className="grid grid-cols-1 @sm:grid-cols-2 @md:grid-cols-3 gap-6">
              {comp.elements.map((el: any, idx: number) => {
                const imgFit = comp.imageFit === 'contain' ? 'object-contain' : comp.imageFit === 'fill' ? 'object-fill' : 'object-cover';
                const imgScale = comp.imageScale || "100%";
                const cropRatio = comp.aspectRatio || "h-48";

                return (
                  <div
                    key={idx}
                    className={`group relative glass-panel rounded-xl overflow-hidden border transition-all duration-300 ${styles.border} ${styles.shadow} ${alignClass}`}
                  >
                    <div className={`w-full ${cropRatio} overflow-hidden relative bg-black/60 border-b border-white/5`}>
                      <FuturisticImage
                        src={resolveDirectImageUrl(el.imageUrl || "/web images/z00_login.png")}
                        alt={el.label}
                        className={`h-full transition-transform duration-500 group-hover:scale-105 ${imgFit}`}
                        style={{ width: imgScale, margin: "0 auto" }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent opacity-80" />
                      <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end">
                        <TypoElement as="span" comp={comp} globalLayout={globalLayout} className={`text-[9px] font-bold px-2 py-0.5 rounded ${styles.badge}`}>
                          {el.label}
                        </TypoElement>
                      </div>
                    </div>
                    <div className="p-4 bg-black/20">
                      <p className="text-xs text-gray-300 leading-relaxed min-h-[40px]">
                        {el.value}
                      </p>
                      {el.linkUrl && (
                        <TypoElement as="a"
                          href={el.linkUrl}
                          className={`mt-3 w-full inline-flex items-center justify-center gap-1 px-4 py-2 border rounded text-xs font-bold transition-all ${styles.button}`} comp={comp} globalLayout={globalLayout}
                        >
                          <span>VIEW DETAILS</span>
                          <Icons.ArrowUpRight className="w-3.5 h-3.5" />
                        </TypoElement>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      );
    }

    case "split_feature": {
      const isRight = comp.mediaPosition === "right";
      const alignClass = comp.alignText === 'center' ? 'text-center' : comp.alignText === 'right' ? 'text-right' : 'text-left';
      const itemsAlign = comp.alignText === 'center' ? 'items-center text-center' : comp.alignText === 'right' ? 'items-end text-right' : 'items-start text-left';
      
      // Parse scale percentage (20% to 100%) to column spans out of 12 columns
      const scalePct = parseInt(comp.imageScale || "40%");
      const mediaSpan = Math.min(Math.max(Math.round(scalePct / 8.33), 2), 10);
      const textSpan = 12 - mediaSpan;

      return (
        <section key={index} className={`glass-panel rounded-2xl mb-8 border transition-all duration-300 ${styles.border} ${styles.shadow} ${comp.paddingY || "p-6 @md:p-8"} ${comp.maxWidth || ""} mx-auto w-full ${alignClass}`}>
          <div className="grid grid-cols-1 @lg:grid-cols-12 gap-8 items-center">
            
            {/* Text Content */}
            <div 
              className={`flex flex-col gap-4 ${isRight ? "order-1" : "order-2"}`}
              style={{ gridColumn: `span ${textSpan} / span ${textSpan}` }}
            >
              {comp.badgeText && (
                <TypoElement as="span" className={`text-[10px] font-semibold px-2.5 py-1 rounded ${styles.badge} ${comp.alignText === 'center' ? 'mx-auto' : comp.alignText === 'right' ? 'ml-auto' : ''}`} comp={comp} globalLayout={globalLayout}>
                  {comp.badgeText}
                </TypoElement>
              )}
              <TypoElement as="h2" comp={comp} globalLayout={globalLayout} className="text-2xl @md:text-3xl font-bold text-white">
                {comp.title}
              </TypoElement>
              <p className="text-gray-400 text-xs @md:text-sm leading-relaxed">
                {comp.subtitle}
              </p>

              {comp.elements && comp.elements.length > 0 && (
                <div className="space-y-3 w-full mt-2 text-left">
                  {comp.elements.map((el: any, idx: number) => (
                    <div key={idx} className="flex items-start gap-3 bg-black/40 p-3 rounded-lg border border-white/5">
                      <div className={`mt-0.5 ${styles.text}`}>
                        <DynamicIcon name={el.icon} className="w-4 h-4" />
                      </div>
                      <div>
                        <TypoElement as="div" comp={comp} globalLayout={globalLayout} className="text-[10px] text-gray-500">{el.label}</TypoElement>
                        <div className="text-xs text-gray-300 mt-0.5 leading-relaxed">{el.value}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {comp.buttonText && (
                comp.buttonLink ? (
                  <TypoElement as="a" href={comp.buttonLink} target={comp.buttonLink.startsWith('http') ? '_blank' : '_self'} rel="noopener noreferrer" className={`inline-block mt-4 px-6 py-2 border rounded text-xs font-semibold transition-all duration-300 ${styles.button} ${comp.alignText === 'center' ? 'mx-auto' : comp.alignText === 'right' ? 'ml-auto' : ''}`} comp={comp} globalLayout={globalLayout}>
                    {comp.buttonText}
                  </TypoElement>
                ) : (
                  <TypoElement as="button" className={`mt-4 px-6 py-2 border rounded text-xs font-semibold transition-all duration-300 ${styles.button} ${comp.alignText === 'center' ? 'mx-auto' : comp.alignText === 'right' ? 'ml-auto' : ''}`} comp={comp} globalLayout={globalLayout}>
                    {comp.buttonText}
                  </TypoElement>
                )
              )}
            </div>

            {/* Media Block */}
            <div 
              className={`${isRight ? "order-2" : "order-1"}`}
              style={{ gridColumn: `span ${mediaSpan} / span ${mediaSpan}` }}
            >
              <div className={`w-full ${comp.aspectRatio || "aspect-video"} rounded-xl overflow-hidden border border-white/10 shadow-2xl relative bg-black/60 group`}>
                {comp.mediaUrl && comp.mediaUrl.endsWith(".mp4") ? (
                  <video 
                    src={comp.mediaUrl} 
                    muted 
                    autoPlay 
                    loop 
                    playsInline 
                    className="w-full h-full object-cover" 
                  />
                ) : (
                  <FuturisticImage
                    src={resolveDirectImageUrl(comp.mediaUrl || "/web images/z00_login.png")}
                    alt={comp.title}
                    className={`w-full h-full ${comp.imageFit === 'contain' ? 'object-contain' : comp.imageFit === 'fill' ? 'object-fill' : 'object-cover'} transition-transform duration-500 group-hover:scale-105`}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3 right-3 flex items-center gap-1 px-2 py-0.5 bg-black/60 rounded border border-white/5">
                  <Icons.Eye className={`w-3.5 h-3.5 ${styles.text}`} />
                  <span className="text-[8px] font-orbitron text-gray-400">MEDIA FEED</span>
                </div>
              </div>
            </div>

          </div>
        </section>
      );
    }

    case "footer": {
      const align = globalLayout?.footerAlignment || "between";
      const containerClass = align === "center"
        ? "border-t border-white/10 pt-6 pb-2 mt-12 flex flex-col items-center justify-center gap-4 text-center w-full"
        : "border-t border-white/10 pt-6 pb-2 mt-12 flex flex-col @md:flex-row justify-between items-center gap-4 text-left w-full";
      return (
        <footer key={index} className={containerClass}>
          <div>
            <TypoElement as="h4" comp={comp} globalLayout={globalLayout} className="text-xs font-bold text-white">{comp.title}</TypoElement>
            <p className="text-[10px] text-gray-500 mt-1">{comp.subtitle}</p>
          </div>
          {comp.elements && (
            <div className="flex flex-wrap justify-center gap-4">
              {comp.elements.map((el, idx) => (
                <div key={idx} className="flex items-center gap-1.5 text-[10px] text-gray-400 bg-black/30 px-2.5 py-1 rounded border border-white/5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <TypoElement as="span" comp={comp} globalLayout={globalLayout} className="">{el.label}:</TypoElement>
                  <span className="text-white">{el.value}</span>
                </div>
              ))}
            </div>
          )}
        </footer>
      );
    }

    case "blog_showcase":
      return <BlogShowcaseComponent key={index} comp={comp} index={index} styles={styles} globalLayout={globalLayout} />;

    case "zone_catalog":
      return <ZoneCatalogComponent key={index} comp={comp} index={index} styles={styles} globalLayout={globalLayout} />;
    case "demo_portal":
      return <DemoPortalComponent key={index} comp={comp} index={index} styles={styles} globalLayout={globalLayout} />;
    case "pricing_plans":
      return <PricingPlansComponent key={index} comp={comp} index={index} styles={styles} globalLayout={globalLayout} />;
    case "about_us":
      return <AboutUsComponent key={index} comp={comp} index={index} styles={styles} globalLayout={globalLayout} />;
    case "client_dashboard":
      return <ClientDashboardComponent key={index} comp={comp} index={index} styles={styles} globalLayout={globalLayout} />;
      return <ZoneCatalogComponent key={index} comp={comp} index={index} styles={styles} globalLayout={globalLayout} />;
      return <DemoPortalComponent key={index} comp={comp} index={index} styles={styles} globalLayout={globalLayout} />;
      return <PricingPlansComponent key={index} comp={comp} index={index} styles={styles} globalLayout={globalLayout} />;
      return <AboutUsComponent key={index} comp={comp} index={index} styles={styles} globalLayout={globalLayout} />;
      return <ClientDashboardComponent key={index} comp={comp} index={index} styles={styles} globalLayout={globalLayout} />;

      return <ZoneCatalogComponent key={index} comp={comp} index={index} styles={styles} globalLayout={globalLayout} />;
      return <DemoPortalComponent key={index} comp={comp} index={index} styles={styles} globalLayout={globalLayout} />;
      return <PricingPlansComponent key={index} comp={comp} index={index} styles={styles} globalLayout={globalLayout} />;
      return <AboutUsComponent key={index} comp={comp} index={index} styles={styles} globalLayout={globalLayout} />;
      return <ClientDashboardComponent key={index} comp={comp} index={index} styles={styles} globalLayout={globalLayout} />;

    default:
      return null;
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// SOVEREIGN SYSTEM COMPONENT TYPES (Solutions / Demo / Pricing / About / Client)
// ─────────────────────────────────────────────────────────────────────────────

const ZoneCatalogComponent = ({ comp, index, styles, globalLayout }: { comp: any; index: number; styles: any; globalLayout?: any }) => {
  const [solutionsCategory, setSolutionsCategory] = React.useState("all");
  const [selectedZoneDetail, setSelectedZoneDetail] = React.useState<any>(null);

  // Cost Estimator state variables
  const [estimateCloud, setEstimateCloud] = React.useState(true);
  const [estimateLocal, setEstimateLocal] = React.useState(false);
  const [estimateTerminalQty, setEstimateTerminalQty] = React.useState(0);
  const [estimateScannerQty, setEstimateScannerQty] = React.useState(0);
  const [estimateTabletQty, setEstimateTabletQty] = React.useState(0);
  const [estimateTokenQty, setEstimateTokenQty] = React.useState(0);

  React.useEffect(() => {
    if (selectedZoneDetail) {
      setEstimateCloud(true);
      setEstimateLocal(false);
      setEstimateTerminalQty(0);
      setEstimateScannerQty(0);
      setEstimateTabletQty(0);
      setEstimateTokenQty(0);
    }
  }, [selectedZoneDetail]);

  const zonesToRender = comp.zones && comp.zones.length > 0 ? comp.zones : ZONES_DATA;

  const filteredZones = zonesToRender.filter((zone: any) => {
    if (solutionsCategory === "all") return true;
    return zone.category === solutionsCategory;
  });

  const calculateZoneEstimate = () => {
    if (!selectedZoneDetail) return 0;
    let total = 0;
    if (estimateCloud) total += (selectedZoneDetail.cloudPrice || 0);
    if (estimateLocal) total += (selectedZoneDetail.localPrice || 0);
    total += estimateTerminalQty * (selectedZoneDetail.terminalPrice || 450);
    total += estimateScannerQty * (selectedZoneDetail.scannerPrice || 300);
    total += estimateTabletQty * (selectedZoneDetail.tabletPrice || 150);
    total += estimateTokenQty * (selectedZoneDetail.tokenPrice || 500);
    return total;
  };

  const getZoneImage = (zone: any) => {
    if (zone.imageUrl && zone.imageUrl.trim() !== "") return resolveDirectImageUrl(zone.imageUrl);
    switch (zone.category) {
      case "hospitality":
        return "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=600&auto=format&fit=crop";
      case "pos":
        return "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=600&auto=format&fit=crop";
      case "erp":
        return "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop";
      case "ops":
        return "https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=600&auto=format&fit=crop";
      case "admin":
      default:
        return "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=600&auto=format&fit=crop";
    }
  };

  const getAccentClasses = (accentColor: string) => {
    switch (accentColor) {
      case "pink":
        return {
          border: "hover:border-pink-500/50 hover:shadow-[0_0_20px_rgba(236,72,153,0.25)]",
          badge: "bg-pink-500/10 text-pink-300 border border-pink-500/30",
          text: "text-pink-400 drop-shadow-[0_0_8px_rgba(236,72,153,0.5)]",
          glowBar: "bg-pink-500"
        };
      case "green":
        return {
          border: "hover:border-emerald-400/50 hover:shadow-[0_0_20px_rgba(52,211,153,0.25)]",
          badge: "bg-emerald-500/10 text-emerald-300 border border-emerald-400/30",
          text: "text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.5)]",
          glowBar: "bg-emerald-400"
        };
      case "amber":
        return {
          border: "hover:border-amber-500/50 hover:shadow-[0_0_20px_rgba(245,158,11,0.25)]",
          badge: "bg-amber-500/10 text-amber-300 border border-amber-500/30",
          text: "text-amber-400 drop-shadow-[0_0_8px_rgba(245,158,11,0.5)]",
          glowBar: "bg-amber-500"
        };
      case "cyan":
      default:
        return {
          border: "hover:border-cyan-400/50 hover:shadow-[0_0_20px_rgba(6,182,212,0.25)]",
          badge: "bg-cyan-500/10 text-cyan-300 border border-cyan-400/30",
          text: "text-cyan-400 drop-shadow-[0_0_8px_rgba(6,182,212,0.5)]",
          glowBar: "bg-cyan-400"
        };
    }
  };

  const alignClass = comp.alignText === 'center' ? 'text-center' : comp.alignText === 'right' ? 'text-right' : 'text-left';

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className={`glass-panel p-6 rounded-2xl border ${styles?.border} flex flex-col @md:flex-row gap-6 justify-between items-start @md:items-center`}>
        <div className={alignClass}>
          <h2 className="text-xl font-bold font-orbitron text-white uppercase tracking-wider">
            {comp.title || "Miracle OS sovereign zone catalog"}
          </h2>
          <p className="text-xs text-gray-400 mt-1 max-w-xl">
            {comp.subtitle || "Miracle OS replaces fragmented vendor silos (PMS, POS, CRM, accounting, HR) by writing operations directly into a single database kernel. Explore the 24 Sovereign Zones below."}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: "all", label: "ALL ZONES" },
            { id: "hospitality", label: "HOSPITALITY/PMS" },
            { id: "pos", label: "F&B/RETAIL POS" },
            { id: "erp", label: "ERP/ACCOUNTS" },
            { id: "ops", label: "OPS/COLLABORATION" },
            { id: "admin", label: "ADMIN/SRE" }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSolutionsCategory(cat.id)}
              className={`text-[10px] font-orbitron font-bold px-3 py-1.5 rounded-lg border transition-all duration-300 ${
                solutionsCategory === cat.id
                  ? "bg-cyan-500/20 text-cyan-300 border-cyan-400/50 shadow-[0_0_10px_rgba(6,182,212,0.15)]"
                  : "bg-black/40 text-gray-400 border-white/5 hover:border-gray-500 hover:text-white"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 @md:grid-cols-2 @lg:grid-cols-3 gap-4">
        {filteredZones.map((zone: any) => {
          let accentColor = "cyan";
          if (zone.category === "pos") accentColor = "pink";
          else if (zone.category === "erp") accentColor = "green";
          else if (zone.category === "ops") accentColor = "amber";

          const zoneStyles = getAccentClasses(accentColor);
          const zoneImage = getZoneImage(zone);

          return (
            <div
              key={zone.id}
              onClick={() => setSelectedZoneDetail(zone)}
              className={`group relative h-96 rounded-2xl border border-white/5 bg-slate-950/40 backdrop-blur-md cursor-pointer overflow-hidden transition-all duration-500 hover:-translate-y-1.5 flex flex-col justify-between ${zoneStyles.border}`}
            >
              {/* Background Image/Thumbnail Container */}
              <div className="absolute inset-x-0 top-0 h-48 overflow-hidden relative shrink-0">
                <div className="absolute inset-0 bg-gradient-to-b from-slate-950/20 via-slate-950/60 to-slate-950 z-10" />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-all duration-500 z-10" />
                
                <FuturisticImage 
                  src={resolveDirectImageUrl(zoneImage)} 
                  alt={zone.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out opacity-75 group-hover:opacity-100" 
                  onError={(e: any) => { (e.target as any).src = 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop'; }}
                />
                
                <div className="absolute top-4 inset-x-4 z-20 flex justify-between items-center">
                  <span className={`text-[10px] font-orbitron font-extrabold px-2.5 py-0.5 rounded-md tracking-wider ${zoneStyles.badge} shadow-[0_4px_12px_rgba(0,0,0,0.5)]`}>
                    {zone.code}
                  </span>
                  <span className="text-[9px] font-orbitron font-semibold text-white/60 bg-black/40 backdrop-blur-md border border-white/10 px-2 py-0.5 rounded uppercase tracking-widest">
                    {zone.category}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="px-5 pb-5 pt-2 flex flex-col flex-1 justify-between z-20 relative">
                <div className="space-y-2">
                  <h3 className="text-sm font-bold font-orbitron text-white group-hover:text-cyan-300 transition-colors uppercase tracking-wide leading-snug">
                    {zone.name}
                  </h3>
                  <p className="text-[11px] text-gray-400 group-hover:text-gray-300 leading-relaxed font-sans line-clamp-3 transition-colors">
                    {zone.pitch}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/5 flex flex-col gap-2 shrink-0">
                  <div className="flex justify-between items-center text-[9px] font-mono text-gray-500">
                    <span className="flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                      ACCESS: {zone.access}
                    </span>
                    <span className={`font-orbitron font-bold uppercase transition-all duration-300 ${zoneStyles.text}`}>
                      EXPLORE
                    </span>
                  </div>
                </div>
              </div>
              
              <div className={`absolute bottom-0 inset-x-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${zoneStyles.glowBar}`} />
            </div>
          );
        })}
      </div>

      {selectedZoneDetail && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="glass-panel p-0 rounded-2xl w-full max-w-5xl border border-cyan-400/30 max-h-[90vh] h-[80vh] overflow-hidden relative flex flex-col @md:flex-row shadow-2xl shadow-cyan-500/20 animate-in fade-in zoom-in duration-300">
            
            <button
              onClick={() => setSelectedZoneDetail(null)}
              className="absolute top-4 right-4 z-50 text-white/50 hover:text-white bg-black/50 hover:bg-black/80 p-2 rounded-full transition-all"
            >
              <Icons.X className="w-5 h-5" />
            </button>

            {/* Left Column: Text & Auto-scrolling Features */}
            <div className="w-full @md:w-1/2 p-6 @md:p-8 flex flex-col h-full bg-black/40 overflow-y-auto overflow-x-hidden custom-scrollbar space-y-6">
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-xs font-orbitron font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-400/30 px-3 py-1 rounded shadow-[0_0_10px_rgba(6,182,212,0.2)]">
                  {selectedZoneDetail.code}
                </span>
                <h3 className="text-2xl font-bold font-orbitron text-white uppercase tracking-wide">
                  {selectedZoneDetail.name}
                </h3>
              </div>

              <div>
                <h4 className="text-[10px] font-orbitron font-bold text-cyan-400 uppercase tracking-widest mb-2">Executive Overview</h4>
                <p className="text-xs text-gray-300 leading-relaxed font-sans bg-black/40 border border-white/5 p-4 rounded-xl">
                  {selectedZoneDetail.pitch}
                </p>
              </div>

              {/* Cost Estimator Section */}
              <div className="bg-slate-900/60 border border-cyan-500/25 rounded-2xl p-5 space-y-4 shadow-[0_0_20px_rgba(6,182,212,0.05)]">
                <div className="flex justify-between items-center border-b border-white/5 pb-2">
                  <div className="flex items-center gap-2">
                    <Icons.Calculator className="w-4 h-4 text-cyan-400" />
                    <span className="text-xs font-orbitron font-bold text-white uppercase tracking-wider">Zone Cost Estimator</span>
                  </div>
                  <span className="text-[9px] font-mono text-cyan-300 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-400/20">INTERACTIVE</span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button 
                    onClick={() => setEstimateCloud(!estimateCloud)}
                    className={`p-3 rounded-xl border flex flex-col items-start gap-1 transition-all duration-300 ${
                      estimateCloud 
                        ? "bg-cyan-500/10 border-cyan-400/40 text-left shadow-[0_0_12px_rgba(6,182,212,0.1)]" 
                        : "bg-black/40 border-white/5 text-left opacity-60 hover:opacity-100"
                    }`}
                  >
                    <div className="flex justify-between items-center w-full">
                      <span className="text-[9px] font-orbitron font-bold text-gray-400">CLOUD LICENSE</span>
                      <div className={`w-2 h-2 rounded-full ${estimateCloud ? "bg-cyan-400 animate-pulse" : "bg-gray-600"}`} />
                    </div>
                    <span className="text-sm font-mono font-bold text-white">${selectedZoneDetail.cloudPrice || 0}<span className="text-[9px] text-gray-400 font-sans">/mo</span></span>
                  </button>

                  <button 
                    onClick={() => setEstimateLocal(!estimateLocal)}
                    className={`p-3 rounded-xl border flex flex-col items-start gap-1 transition-all duration-300 ${
                      estimateLocal 
                        ? "bg-pink-500/10 border-pink-400/40 text-left shadow-[0_0_12px_rgba(236,72,153,0.1)]" 
                        : "bg-black/40 border-white/5 text-left opacity-60 hover:opacity-100"
                    }`}
                  >
                    <div className="flex justify-between items-center w-full">
                      <span className="text-[9px] font-orbitron font-bold text-gray-400">LOCAL HOSTING</span>
                      <div className={`w-2 h-2 rounded-full ${estimateLocal ? "bg-pink-400 animate-pulse" : "bg-gray-600"}`} />
                    </div>
                    <span className="text-sm font-mono font-bold text-white">${selectedZoneDetail.localPrice || 0}<span className="text-[9px] text-gray-400 font-sans"> one-off</span></span>
                  </button>
                </div>

                <div className="space-y-2.5">
                  <span className="text-[9px] font-orbitron font-bold text-gray-500 uppercase tracking-widest block">Hardware Integration</span>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="bg-black/40 border border-white/5 p-2 rounded-xl flex items-center justify-between">
                      <div className="flex flex-col">
                        <span className="text-[9px] font-bold text-white uppercase truncate">POS Terminal</span>
                        <span className="text-[8px] font-mono text-gray-500">${selectedZoneDetail.terminalPrice || 450} ea</span>
                      </div>
                      <div className="flex items-center gap-2 border border-white/10 rounded-lg p-0.5 bg-black/60 shrink-0">
                        <button onClick={() => setEstimateTerminalQty(Math.max(0, estimateTerminalQty - 1))} className="w-5 h-5 flex items-center justify-center text-xs font-bold text-gray-400 hover:text-white transition-colors">-</button>
                        <span className="w-5 text-center text-xs font-mono font-bold text-white">{estimateTerminalQty}</span>
                        <button onClick={() => setEstimateTerminalQty(estimateTerminalQty + 1)} className="w-5 h-5 flex items-center justify-center text-xs font-bold text-gray-400 hover:text-white transition-colors">+</button>
                      </div>
                    </div>

                    <div className="bg-black/40 border border-white/5 p-2 rounded-xl flex items-center justify-between">
                      <div className="flex flex-col">
                        <span className="text-[9px] font-bold text-white uppercase truncate">Scanner</span>
                        <span className="text-[8px] font-mono text-gray-500">${selectedZoneDetail.scannerPrice || 300} ea</span>
                      </div>
                      <div className="flex items-center gap-2 border border-white/10 rounded-lg p-0.5 bg-black/60 shrink-0">
                        <button onClick={() => setEstimateScannerQty(Math.max(0, estimateScannerQty - 1))} className="w-5 h-5 flex items-center justify-center text-xs font-bold text-gray-400 hover:text-white transition-colors">-</button>
                        <span className="w-5 text-center text-xs font-mono font-bold text-white">{estimateScannerQty}</span>
                        <button onClick={() => setEstimateScannerQty(estimateScannerQty + 1)} className="w-5 h-5 flex items-center justify-center text-xs font-bold text-gray-400 hover:text-white transition-colors">+</button>
                      </div>
                    </div>

                    <div className="bg-black/40 border border-white/5 p-2 rounded-xl flex items-center justify-between">
                      <div className="flex flex-col">
                        <span className="text-[9px] font-bold text-white uppercase truncate">Tablet</span>
                        <span className="text-[8px] font-mono text-gray-500">${selectedZoneDetail.tabletPrice || 150} ea</span>
                      </div>
                      <div className="flex items-center gap-2 border border-white/10 rounded-lg p-0.5 bg-black/60 shrink-0">
                        <button onClick={() => setEstimateTabletQty(Math.max(0, estimateTabletQty - 1))} className="w-5 h-5 flex items-center justify-center text-xs font-bold text-gray-400 hover:text-white transition-colors">-</button>
                        <span className="w-5 text-center text-xs font-mono font-bold text-white">{estimateTabletQty}</span>
                        <button onClick={() => setEstimateTabletQty(estimateTabletQty + 1)} className="w-5 h-5 flex items-center justify-center text-xs font-bold text-gray-400 hover:text-white transition-colors">+</button>
                      </div>
                    </div>

                    <div className="bg-black/40 border border-white/5 p-2 rounded-xl flex items-center justify-between">
                      <div className="flex flex-col">
                        <span className="text-[9px] font-bold text-white uppercase truncate">Security Token</span>
                        <span className="text-[8px] font-mono text-gray-500">${selectedZoneDetail.tokenPrice || 500} ea</span>
                      </div>
                      <div className="flex items-center gap-2 border border-white/10 rounded-lg p-0.5 bg-black/60 shrink-0">
                        <button onClick={() => setEstimateTokenQty(Math.max(0, estimateTokenQty - 1))} className="w-5 h-5 flex items-center justify-center text-xs font-bold text-gray-400 hover:text-white transition-colors">-</button>
                        <span className="w-5 text-center text-xs font-mono font-bold text-white">{estimateTokenQty}</span>
                        <button onClick={() => setEstimateTokenQty(estimateTokenQty + 1)} className="w-5 h-5 flex items-center justify-center text-xs font-bold text-gray-400 hover:text-white transition-colors">+</button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-black/60 border border-cyan-400/20 p-4 rounded-xl flex justify-between items-center shrink-0">
                  <div className="flex flex-col text-left">
                    <span className="text-[9px] font-orbitron font-bold text-gray-400 uppercase">Estimated Zone Total</span>
                    <span className="text-[8px] text-gray-500 font-sans">Calculated for this selected zone</span>
                  </div>
                  <div className="text-right">
                    <span className="text-lg font-mono font-bold text-cyan-400 drop-shadow-[0_0_8px_rgba(6,182,212,0.4)]">
                      ${calculateZoneEstimate().toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-[10px] font-orbitron font-bold text-pink-500 uppercase tracking-widest mb-3">Enterprise Capabilities</h4>
                <div className="grid grid-cols-1 @md:grid-cols-2 gap-2">
                  {selectedZoneDetail.features.map((feat: string, i: number) => (
                    <div key={i} className="flex gap-2.5 items-center text-xs text-gray-300 bg-black/20 px-3.5 py-2.5 rounded-xl border border-white/5 shadow-sm">
                      <Icons.CheckCircle2 className="w-4 h-4 text-pink-500 shrink-0 shadow-[0_0_10px_rgba(255,0,127,0.3)] rounded-full" />
                      <span className="text-left">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 @md:grid-cols-2 gap-4 border-t border-white/5 pt-4">
                <div>
                  <h4 className="text-[10px] font-orbitron font-bold text-amber-500 uppercase tracking-widest mb-1.5">Transactional Data Flow</h4>
                  <div className="bg-black/40 p-3.5 rounded-xl border border-white/5 font-mono text-[9px] leading-relaxed text-gray-400 text-left min-h-[100px] overflow-y-auto">
                    {selectedZoneDetail.dataFlow}
                  </div>
                </div>
                <div>
                  <h4 className="text-[10px] font-orbitron font-bold text-emerald-400 uppercase tracking-widest mb-1.5">Database Scope</h4>
                  <div className="bg-black/40 p-3.5 rounded-xl border border-white/5 text-[9px] leading-relaxed space-y-2 text-left min-h-[100px] overflow-y-auto">
                    <div className="flex gap-1.5"><span className="text-emerald-400 font-mono">TABLES:</span> <code className="text-gray-400 font-mono break-all">{selectedZoneDetail.tables?.join(", ")}</code></div>
                    <div className="flex gap-1.5"><span className="text-emerald-400 font-mono">API NODES:</span> <code className="text-gray-400 font-mono break-all">{selectedZoneDetail.endpoints?.join(", ")}</code></div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex justify-between items-center text-[9px] text-gray-500 font-mono shrink-0">
                <span>SYSTEM TARGET PATH: {selectedZoneDetail.path}</span>
                <span>CLEARANCE: {selectedZoneDetail.access}</span>
              </div>
            </div>

            {/* Right Column: Auto-scrolling Image Carousel */}
            <div className="w-full @md:w-1/2 bg-black relative h-[300px] @md:h-full overflow-hidden group">
              <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/80 via-transparent to-black/20 pointer-events-none" />
              
              <div className="relative w-full h-full flex flex-col items-center justify-center mask-image-vertical-fade">
                <div className="absolute w-full animate-[marquee-vertical_35s_linear_infinite] group-hover:[animation-play-state:paused] flex flex-col pt-4">
                  {(() => {
                    let items = selectedZoneDetail.carouselMedia && selectedZoneDetail.carouselMedia.length > 0
                      ? selectedZoneDetail.carouselMedia
                      : [
                          getZoneImage(selectedZoneDetail),
                          "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop",
                          "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop"
                        ];

                    if (items.length < 6) {
                      items = [...items, ...items, ...items];
                    }

                    return items.map((url: string, i: number) => {
                      const driveRegex = /(?:drive\.google\.com\/(?:file\/d\/|open\?id=)|docs\.google\.com\/file\/d\/)([a-zA-Z0-9_-]+)/;
                      const driveMatch = url.match(driveRegex);
                      if (driveMatch) {
                        const fileId = driveMatch[1];
                        return (
                          <div key={i} className="w-full h-[300px] @md:h-[400px] p-4 shrink-0">
                            <FuturisticImage 
                              src={`https://lh3.googleusercontent.com/d/${fileId}`} 
                              className="w-full h-full border border-white/10 rounded-2xl opacity-70 hover:opacity-100 transition-opacity object-cover" 
                              alt="Google Drive Showcase"
                            />
                          </div>
                        );
                      }

                      let ytRegExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
                      let ytMatch = url.match(ytRegExp);
                      if (ytMatch && ytMatch[2].length === 11) {
                        const videoId = ytMatch[2];
                        return (
                          <div key={i} className="w-full h-[300px] @md:h-[400px] p-4 shrink-0">
                            <iframe 
                              src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=0&showinfo=0`} 
                              className="w-full h-full border border-white/10 rounded-2xl opacity-70 hover:opacity-100 transition-opacity" 
                              allow="autoplay; encrypted-media"
                              title="YouTube Showcase"
                            />
                          </div>
                        );
                      }

                      const isVideo = /\.(mp4|webm|ogg)/i.test(url);
                      if (isVideo) {
                        return (
                          <div key={i} className="w-full h-[300px] @md:h-[400px] p-4 shrink-0">
                            <video 
                              src={url} 
                              muted 
                              autoPlay 
                              loop 
                              playsInline 
                              className="w-full h-full object-cover rounded-2xl border border-white/10 shadow-2xl opacity-70 hover:opacity-100 transition-opacity"
                            />
                          </div>
                        );
                      }

                      return (
                        <div key={i} className="w-full h-[300px] @md:h-[400px] p-4 shrink-0">
                          <FuturisticImage 
                            src={resolveDirectImageUrl(url)} 
                            alt="Enterprise Solution" 
                            className="w-full h-full object-cover rounded-2xl border border-white/10 shadow-2xl opacity-70 hover:opacity-100 transition-opacity"
                            onError={(e: any) => { (e.target as any).src = 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop'; }}
                          />
                        </div>
                      );
                    });
                  })()}
                </div>
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

const DemoPortalComponent = ({ comp, index, styles, globalLayout }: { comp: any; index: number; styles: any; globalLayout?: any }) => {
  const [terminalUser, setTerminalUser] = React.useState("");
  const [terminalPass, setTerminalPass] = React.useState("");
  const [terminalError, setTerminalError] = React.useState("");
  const [terminalSuccess, setTerminalSuccess] = React.useState(false);

  const handleTerminalLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setTerminalError("");
    setTerminalSuccess(false);

    if (terminalUser.toUpperCase() === "VISITOR" && terminalPass === "Miracle4U") {
      setTerminalSuccess(true);
      setTimeout(() => {
        window.location.hash = "#client-area";
        setTerminalSuccess(false);
      }, 1200);
    } else {
      setTerminalError("ACCESS REFUSED: INVALID CREDENTIALS OR SECURITY SIGNATURE MISMATCH.");
    }
  };

  return (
    <div className="grid grid-cols-1 @lg:grid-cols-12 gap-6 items-start animate-in fade-in duration-300">
      <div className="@lg:col-span-5 flex flex-col gap-6 text-left">
        <div className={`glass-panel p-6 rounded-2xl border ${styles.border} relative overflow-hidden`}>
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-xl pointer-events-none" />
          <div className="flex items-center gap-2 mb-4">
            <Icons.Globe className="w-5 h-5 text-cyan-400" />
            <h3 className="text-sm font-bold font-orbitron text-white uppercase tracking-widest">
              {comp.title}
            </h3>
          </div>
          <p className="text-xs text-gray-400 leading-relaxed mb-6">
            {comp.subtitle}
          </p>

          <a
            href="https://miracle.vigilantitsolution.com/"
            target="_blank"
            rel="noopener noreferrer"
            className={`w-full flex items-center justify-center gap-2 border font-orbitron font-bold text-xs py-3 rounded-xl transition-all duration-300 ${styles.button}`}
          >
            <Icons.Terminal className="w-4 h-4" />
            <span>LAUNCH MASTER DEMO PORTAL</span>
          </a>

          <div className="mt-6 border-t border-white/5 pt-4">
            <h4 className="text-[10px] font-orbitron font-bold text-gray-500 uppercase tracking-widest mb-3">Pre-Configured Session Access</h4>
            <div className="space-y-2.5">
              <div className="bg-black/40 p-3 rounded-xl border border-white/5 text-xs text-gray-300">
                <div className="flex justify-between font-semibold font-orbitron text-cyan-400 mb-1">
                  <span>1. READ-ONLY EVALUATOR</span>
                  <span className="text-[9px] border border-cyan-400/30 px-1 rounded bg-cyan-500/5">VISITOR</span>
                </div>
                <p className="text-[10px] text-gray-400 leading-relaxed">Qualifications bypass mode. Full viewing access to all 24 zones, operations grid, and ledger flows.</p>
                <div className="mt-2 font-mono text-[10px] flex gap-4 text-cyan-300 bg-black/60 px-2 py-1 rounded">
                  <span>ID: <code className="text-white">Visitor</code></span>
                  <span>PASS: <code className="text-white">Miracle4U</code></span>
                </div>
              </div>

              <div className="bg-black/40 p-3 rounded-xl border border-white/5 text-xs text-gray-300">
                <div className="flex justify-between font-semibold font-orbitron text-pink-500 mb-1">
                  <span>2. CDO ADMINISTRATOR</span>
                  <span className="text-[9px] border border-pink-500/30 px-1 rounded bg-pink-500/5">ADMIN</span>
                </div>
                <p className="text-[10px] text-gray-400 leading-relaxed">Sovereign clearance. Full command authorization, inventory resets, and strategic war room controls.</p>
                <div className="mt-2 font-mono text-[10px] flex gap-4 text-pink-300 bg-black/60 px-2 py-1 rounded">
                  <span>ID: <code className="text-white">ADMIN</code></span>
                  <span>PASS: <code className="text-white">M@ntala@14@</code></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="@lg:col-span-7">
        <div className="glass-panel rounded-2xl border border-white/5 overflow-hidden">
          <div className="bg-black/90 border-b border-white/5 px-5 py-3 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Icons.Terminal className="w-4 h-4 text-pink-500" />
              <span className="text-xs font-bold font-orbitron text-white tracking-wider">[ SOVEREIGN TERMINAL SHELL ]</span>
            </div>
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
          </div>

          <div className="p-6 bg-black/50 min-h-[380px] flex flex-col justify-between">
            <div className="space-y-4 font-mono text-[11px] leading-relaxed text-gray-400 text-left">
              <div>&gt; INITIATING SECURITY HANDSHAKE PROTOCOLS...</div>
              <div>&gt; NODE ACCESS GRANTED. CREDENTIAL CHECK REQUIRED.</div>
              
              {terminalError && (
                <div className="text-rose-400 bg-rose-950/20 border border-rose-500/20 p-3 rounded-lg flex items-center gap-2">
                  <Icons.ShieldAlert className="w-4 h-4 shrink-0" />
                  <span>{terminalError}</span>
                </div>
              )}

              {terminalSuccess && (
                <div className="text-emerald-400 bg-emerald-950/20 border border-emerald-500/20 p-3 rounded-lg flex items-center gap-2 animate-pulse">
                  <Icons.Check className="w-4 h-4 shrink-0" />
                  <span>HANDSHAKE VERIFIED. CREATING SECURE SESSION JWT... REDIRECTING.</span>
                </div>
              )}
            </div>

            <form onSubmit={handleTerminalLogin} className="space-y-4 mt-6">
              <div className="grid grid-cols-1 @md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5 text-left">
                  <label className="text-[10px] font-orbitron font-bold text-gray-400 uppercase tracking-wider">USER LOGIN ID</label>
                  <input
                    type="text"
                    value={terminalUser}
                    onChange={(e) => setTerminalUser(e.target.value)}
                    placeholder="e.g., VISITOR"
                    className="bg-black/80 border border-white/15 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-cyan-400/50 font-mono"
                  />
                </div>
                
                <div className="flex flex-col gap-1.5 text-left">
                  <label className="text-[10px] font-orbitron font-bold text-gray-400 uppercase tracking-wider">ACCESS CODE</label>
                  <input
                    type="password"
                    value={terminalPass}
                    onChange={(e) => setTerminalPass(e.target.value)}
                    placeholder="••••••••"
                    className="bg-black/80 border border-white/15 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-cyan-400/50 font-mono"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={terminalSuccess}
                className="w-full bg-black/60 hover:bg-pink-950/30 text-pink-400 hover:text-pink-300 border border-pink-500/20 hover:border-pink-500/50 font-orbitron font-bold text-xs py-3 rounded-xl transition-all duration-300 shadow-[0_0_15px_rgba(236,72,153,0.05)]"
              >
                ESTABLISH KERNEL CONNECT
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

const PricingPlansComponent = ({ comp, index, styles, globalLayout }: { comp: any; index: number; styles: any; globalLayout?: GeneratedLayout }) => {
  const syncedZones = globalLayout?.pages?.solutions?.find((c: any) => c.type === "zone_catalog")?.zones || ZONES_DATA;

  const [priceType, setPriceType] = React.useState<"cloud" | "local">("cloud");
  const [cloudCycle, setCloudCycle] = React.useState<"monthly" | "six_months" | "yearly">("monthly");
  const [deviceTerminals, setDeviceTerminals] = React.useState(0);
  const [deviceScanners, setDeviceScanners] = React.useState(0);
  const [deviceTablets, setDeviceTablets] = React.useState(0);
  const [customTokens, setCustomTokens] = React.useState(0);
  const [selectedZones, setSelectedZones] = React.useState<string[]>(syncedZones.map((z: any) => z.id));

  const toggleZone = (id: string) => {
    setSelectedZones((prev) => 
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleSuiteSelection = (suiteName: string) => {
    const suiteZoneIds = syncedZones.filter((z: any) => z.category === suiteName).map((z: any) => z.id);
    const allSelected = suiteZoneIds.every((id: any) => selectedZones.includes(id));
    
    if (allSelected) {
      setSelectedZones((prev) => prev.filter(id => !suiteZoneIds.includes(id)));
    } else {
      setSelectedZones((prev) => Array.from(new Set([...prev, ...suiteZoneIds])));
    }
  };

  const selectPricePreset = (preset: "all" | "basic" | "none") => {
    if (preset === "all") {
      setSelectedZones(syncedZones.map((z: any) => z.id));
    } else if (preset === "none") {
      setSelectedZones([]);
    } else if (preset === "basic") {
      const basicIds = syncedZones.filter((z: any) => ["hospitality", "pos", "erp"].includes(z.category)).map((z: any) => z.id);
      setSelectedZones(basicIds);
    }
  };

  const calculatePrice = () => {
    // Dynamic values from builder state, with defaults
    const terminalPrice = comp.terminalPrice ? parseInt(comp.terminalPrice) : 450;
    const scannerPrice = comp.scannerPrice ? parseInt(comp.scannerPrice) : 300;
    const tabletPrice = comp.tabletPrice ? parseInt(comp.tabletPrice) : 150;
    const tokenPrice = comp.tokenPrice ? parseInt(comp.tokenPrice) : 500;
    const overrides = globalLayout?.zoneOverrides || {};

    // Sum each selected zone's individual cloud price (override > comp global > zonesData default)
    const compCloudDefault = comp.cloudZonePrice ? parseInt(comp.cloudZonePrice) : 25;
    const monthlyCloudBase = selectedZones.reduce((sum, id) => {
      const zone = syncedZones.find((z: any) => z.id === id);
      const price = overrides[id]?.cloudPrice ?? zone?.cloudPrice ?? compCloudDefault;
      return sum + price;
    }, 0);

    if (priceType === "cloud") {
      let months = 1;
      let discount = 1.0;
      if (cloudCycle === "six_months") { discount = 0.85; months = 6; }
      else if (cloudCycle === "yearly")  { discount = 0.70; months = 12; }
      const periodTotal = Math.round(monthlyCloudBase * discount * months);
      const tokenCost = customTokens * tokenPrice;
      return periodTotal + tokenCost;
    } else {
      // On-premises = Yearly Cloud Total × 1.40 (industry standard sovereign license handover)
      const yearlyCloud = Math.round(monthlyCloudBase * 0.70 * 12);
      const localTotal = Math.round(yearlyCloud * 1.40);
      const termCost = deviceTerminals * terminalPrice;
      const scanCost = deviceScanners * scannerPrice;
      const tabCost = deviceTablets * tabletPrice;
      const tokenCost = customTokens * tokenPrice;
      return localTotal + termCost + scanCost + tabCost + tokenCost;
    }
  };

  const totalPrice = calculatePrice();
  const zonesCount = selectedZones.length;

  return (
    <div className="grid grid-cols-1 @lg:grid-cols-12 gap-6 items-start animate-in fade-in duration-300">
      <div className="@lg:col-span-8 flex flex-col gap-6 text-left">
        <div className="glass-panel p-6 rounded-2xl border border-white/5">
          <h3 className="text-sm font-bold font-orbitron text-white uppercase tracking-widest mb-4 font-black">
            {comp.title}
          </h3>
          <p className="text-xs text-gray-400 -mt-2 mb-6">{comp.subtitle}</p>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <button
              onClick={() => setPriceType("cloud")}
              className={`p-4 rounded-xl border flex flex-col items-start gap-1 transition-all duration-300 text-left ${
                priceType === "cloud"
                  ? "bg-cyan-500/10 border-cyan-400/50 shadow-[0_0_15px_rgba(6,182,212,0.15)]"
                  : "bg-black/40 border-white/5 hover:border-gray-500"
              }`}
            >
              <span className="text-xs font-bold font-orbitron text-white">CLOUD HOSTING SUPPORT</span>
              <span className="text-[10px] text-gray-400">Monthly support subscriptions starting at $150.</span>
            </button>

            <button
              onClick={() => setPriceType("local")}
              className={`p-4 rounded-xl border flex flex-col items-start gap-1 transition-all duration-300 text-left ${
                priceType === "local"
                  ? "bg-pink-500/10 border-pink-500/50 shadow-[0_0_15px_rgba(236,72,153,0.15)]"
                  : "bg-black/40 border-white/5 hover:border-gray-500"
              }`}
            >
              <span className="text-xs font-bold font-orbitron text-white">ON-PREMISES LOCAL SETUP</span>
              <span className="text-[10px] text-gray-400">Perpetual zone licenses. Buyout local deployment.</span>
            </button>
          </div>

          {priceType === "cloud" && (
            <div className="mb-6 animate-in fade-in duration-200">
              <label className="text-[10px] font-orbitron font-bold text-gray-400 uppercase tracking-wider mb-2 block">Billing Cycle Duration</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: "monthly", label: "MONTHLY", discount: "Base pricing" },
                  { id: "six_months", label: "6 MONTHS", discount: "Save 15%" },
                  { id: "yearly", label: "YEARLY", discount: "Save 30%" }
                ].map((cycle) => (
                  <button
                    key={cycle.id}
                    onClick={() => setCloudCycle(cycle.id as any)}
                    className={`py-2.5 rounded-lg border text-center transition-all duration-300 flex flex-col items-center justify-center ${
                      cloudCycle === cycle.id
                        ? "bg-cyan-500/15 border-cyan-400/50 text-cyan-300"
                        : "bg-black/40 border-white/5 text-gray-400 hover:text-white"
                    }`}
                  >
                    <span className="text-xs font-orbitron font-bold">{cycle.label}</span>
                    <span className="text-[8px] font-mono mt-0.5">{cycle.discount}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {priceType === "local" && (
            <div className="mb-6 grid grid-cols-1 @md:grid-cols-3 gap-4 animate-in fade-in duration-200 border-b border-white/5 pb-6">
              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-orbitron font-bold text-gray-400 uppercase tracking-wider">POS Terminals ($450 ea)</label>
                <div className="flex items-center gap-2 bg-black/60 border border-white/10 rounded-xl px-2.5 py-1">
                  <button
                    type="button"
                    onClick={() => setDeviceTerminals(prev => Math.max(prev - 1, 0))}
                    className="p-1.5 text-gray-400 hover:text-white transition-colors"
                  >
                    <Icons.Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="flex-1 text-center text-xs font-bold text-white font-mono">{deviceTerminals}</span>
                  <button
                    type="button"
                    onClick={() => setDeviceTerminals(prev => prev + 1)}
                    className="p-1.5 text-gray-400 hover:text-white transition-colors"
                  >
                    <Icons.Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-orbitron font-bold text-gray-400 uppercase tracking-wider">Biometric Scanners ($300 ea)</label>
                <div className="flex items-center gap-2 bg-black/60 border border-white/10 rounded-xl px-2.5 py-1">
                  <button
                    type="button"
                    onClick={() => setDeviceScanners(prev => Math.max(prev - 1, 0))}
                    className="p-1.5 text-gray-400 hover:text-white transition-colors"
                  >
                    <Icons.Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="flex-1 text-center text-xs font-bold text-white font-mono">{deviceScanners}</span>
                  <button
                    type="button"
                    onClick={() => setDeviceScanners(prev => prev + 1)}
                    className="p-1.5 text-gray-400 hover:text-white transition-colors"
                  >
                    <Icons.Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-orbitron font-bold text-gray-400 uppercase tracking-wider">In-Room Tablets ($150 ea)</label>
                <div className="flex items-center gap-2 bg-black/60 border border-white/10 rounded-xl px-2.5 py-1">
                  <button
                    type="button"
                    onClick={() => setDeviceTablets(prev => Math.max(prev - 1, 0))}
                    className="p-1.5 text-gray-400 hover:text-white transition-colors"
                  >
                    <Icons.Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="flex-1 text-center text-xs font-bold text-white font-mono">{deviceTablets}</span>
                  <button
                    type="button"
                    onClick={() => setDeviceTablets(prev => prev + 1)}
                    className="p-1.5 text-gray-400 hover:text-white transition-colors"
                  >
                    <Icons.Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="mb-6 border-b border-white/5 pb-6">
            <div className="flex justify-between items-center mb-2">
              <label className="text-[10px] font-orbitron font-bold text-gray-400 uppercase tracking-wider">AGI Custom Development Tokens ($500 ea)</label>
              <span className="text-[9px] bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded font-orbitron font-bold">PRE-PAY CUSTOM CODE</span>
            </div>
            <p className="text-[10px] text-gray-400 leading-relaxed mb-3">
              Pre-purchase tokens to submit custom operational feature requests directly in your Client Command Center. Our AGI writes and deploys code directly into your kernel.
            </p>
            <div className="flex items-center gap-2 bg-black/60 border border-white/10 rounded-xl px-4 py-1.5 max-w-[200px]">
              <button
                type="button"
                onClick={() => setCustomTokens(prev => Math.max(prev - 1, 0))}
                className="p-1.5 text-gray-400 hover:text-white transition-colors"
              >
                <Icons.Minus className="w-4 h-4" />
              </button>
              <span className="flex-1 text-center text-sm font-bold text-white font-mono">{customTokens}</span>
              <button
                type="button"
                onClick={() => setCustomTokens(prev => prev + 1)}
                className="p-1.5 text-gray-400 hover:text-white transition-colors"
              >
                <Icons.Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center border-b border-white/5 pb-2">
              <label className="text-[10px] font-orbitron font-bold text-gray-400 uppercase tracking-wider">Configure System Zone Licenses ({zonesCount})</label>
              <div className="flex gap-2">
                <button onClick={() => selectPricePreset("all")} className="text-[9px] font-orbitron font-semibold text-cyan-400 hover:underline">SELECT ALL</button>
                <button onClick={() => selectPricePreset("basic")} className="text-[9px] font-orbitron font-semibold text-cyan-400 hover:underline">BASIC ERP</button>
                <button onClick={() => selectPricePreset("none")} className="text-[9px] font-orbitron font-semibold text-cyan-400 hover:underline">DESELECT ALL</button>
              </div>
            </div>

            {[
              { id: "hospitality", name: "Hospitality & PMS Zones" },
              { id: "pos", name: "POS & F&B Retail Zones" },
              { id: "erp", name: "Core ERP Accounts & HR" },
              { id: "ops", name: "Operations & Collaboration" },
              { id: "admin", name: "System Admin & Infrastructure" }
            ].map((suite) => {
              const suiteZones = syncedZones.filter((z: any) => z.category === suite.id);
              const allSelected = suiteZones.every((z: any) => selectedZones.includes(z.id));

              return (
                <div key={suite.id} className="bg-black/30 p-4 rounded-xl border border-white/5 space-y-3">
                  <div className="flex justify-between items-center">
                    <h4 className="text-xs font-orbitron font-bold text-white uppercase tracking-wider">{suite.name}</h4>
                    <button
                      type="button"
                      onClick={() => toggleSuiteSelection(suite.id)}
                      className="text-[9px] font-orbitron text-gray-400 hover:text-cyan-400 transition-colors uppercase"
                    >
                      {allSelected ? "DESELECT SUITE" : "SELECT SUITE"}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 @md:grid-cols-2 gap-2">
                    {suiteZones.map((zone: any) => {
                      const isChecked = selectedZones.includes(zone.id);
                      return (
                        <label
                          key={zone.id}
                          className={`flex items-start gap-3 p-2.5 rounded-lg border cursor-pointer select-none transition-all duration-300 ${
                            isChecked
                              ? "bg-cyan-500/[0.03] border-cyan-400/30 text-white"
                              : "bg-black/40 border-white/5 text-gray-500 hover:border-white/10"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => toggleZone(zone.id)}
                            className="mt-0.5 accent-cyan-400 rounded border-white/10 bg-black/60"
                          />
                          <div>
                            <div className="text-xs font-bold font-orbitron uppercase">{zone.code} - {zone.name}</div>
                            <div className="text-[10px] text-gray-400 leading-relaxed mt-0.5">{zone.pitch.substring(0, 75)}...</div>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="@lg:col-span-4 sticky top-4 text-left">
        <div className="glass-panel p-6 rounded-2xl border border-white/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-xl pointer-events-none" />
          <h3 className="text-sm font-bold font-orbitron text-white uppercase tracking-widest mb-4">
            Licensing Estimate
          </h3>

          <div className="space-y-4">
            <div className="flex justify-between items-center border-b border-white/5 pb-2">
              <span className="text-xs text-gray-400">Selected Zones</span>
              <span className="text-xs font-bold text-white font-mono">{zonesCount} / {syncedZones.length}</span>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs text-gray-400">
                <span>Model</span>
                <span className="text-white uppercase font-bold font-orbitron">{priceType}</span>
              </div>
              <div className="flex justify-between text-xs text-gray-400">
                <span>Deploy Licenses</span>
                <span className="text-white font-mono">${priceType === "cloud" ? zonesCount * 25 : zonesCount * 400}</span>
              </div>
              {priceType === "local" && (
                <>
                  <div className="flex justify-between text-xs text-gray-400">
                    <span>Terminals ({deviceTerminals})</span>
                    <span className="text-white font-mono">${deviceTerminals * 450}</span>
                  </div>
                  <div className="flex justify-between text-xs text-gray-400">
                    <span>Scanners ({deviceScanners})</span>
                    <span className="text-white font-mono">${deviceScanners * 300}</span>
                  </div>
                  <div className="flex justify-between text-xs text-gray-400">
                    <span>Tablets ({deviceTablets})</span>
                    <span className="text-white font-mono">${deviceTablets * 150}</span>
                  </div>
                </>
              )}
              {customTokens > 0 && (
                <div className="flex justify-between text-xs text-gray-400">
                  <span>AGI Tokens ({customTokens})</span>
                  <span className="text-white font-mono">${customTokens * 500}</span>
                </div>
              )}
            </div>

            <div className="border-t border-white/10 pt-4 mt-6">
              <div className="flex justify-between items-baseline mb-2">
                <span className="text-xs font-bold text-white font-orbitron">ESTIMATED TOTAL</span>
                <div className="text-right">
                  <span className="text-3xl font-extrabold text-cyan-400 font-orbitron">${totalPrice.toLocaleString()}</span>
                  <span className="text-[9px] text-gray-500 block mt-1 font-orbitron uppercase">{priceType === "cloud" ? `Billed ${cloudCycle}` : "One-Time Payment"}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => alert(`Inquiry submitted for ${zonesCount} zones under ${priceType.toUpperCase()} plan (Total Estimate: $${totalPrice.toLocaleString()}). Our account team will reach out to you within 24 hours.`)}
              className="w-full bg-cyan-500 hover:bg-cyan-400 text-black font-orbitron font-bold text-xs py-3 rounded-xl transition-all duration-300 shadow-[0_0_15px_rgba(6,182,212,0.25)]"
            >
              SUBMIT LICENSE REQUEST
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const AboutUsComponent = ({ comp, index, styles, globalLayout }: { comp: any; index: number; styles: any; globalLayout?: any }) => {
  return (
    <div className="space-y-12 animate-in fade-in duration-300 text-left">
      <div className="glass-panel p-8 rounded-2xl border border-white/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-radial from-transparent to-black/10 pointer-events-none" />
        <h2 className="text-2xl @md:text-3xl font-extrabold font-orbitron text-white uppercase tracking-wider mb-4">
          {comp.title}
        </h2>
        <p className="text-gray-400 text-xs @md:text-sm leading-relaxed max-w-3xl mb-6 font-sans">
          {comp.subtitle}
        </p>

        <div className="grid grid-cols-1 @md:grid-cols-3 gap-6 mt-8">
          <div className="bg-black/40 p-5 rounded-xl border border-white/5 space-y-2">
            <div className="p-2 rounded bg-cyan-500/10 text-cyan-400 w-fit">
              <Icons.Shield className="w-5 h-5" />
            </div>
            <h4 className="text-xs font-bold font-orbitron text-white uppercase mt-2">100% Data Sovereignty</h4>
            <p className="text-[11px] text-gray-400 leading-relaxed font-sans">No third-party SaaS cloud locks. Your database is hosted on your local server nodes or your private VPS, executing fully offline if necessary.</p>
          </div>

          <div className="bg-black/40 p-5 rounded-xl border border-white/5 space-y-2">
            <div className="p-2 rounded bg-pink-500/10 text-pink-500 w-fit">
              <Icons.Cpu className="w-5 h-5" />
            </div>
            <h4 className="text-xs font-bold font-orbitron text-white uppercase mt-2">Closed-Loop Integration</h4>
            <p className="text-[11px] text-gray-400 leading-relaxed font-sans">Every transaction, POS ticket swipe, or inventory wastage writes double-entry postings directly into a GAAP-compliant master ledger vault.</p>
          </div>

          <div className="bg-black/40 p-5 rounded-xl border border-white/5 space-y-2">
            <div className="p-2 rounded bg-amber-500/10 text-amber-500 w-fit">
              <Icons.Globe className="w-5 h-5" />
            </div>
            <h4 className="text-xs font-bold font-orbitron text-white uppercase mt-2">AI-Augmented Iterations</h4>
            <p className="text-[11px] text-gray-400 leading-relaxed font-sans">Leverage secure, local generative AI tokens to write custom business scripts and compile dashboard modules dynamically for specialized layouts.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const ClientDashboardComponent = ({ comp, index, styles, globalLayout }: { comp: any; index: number; styles: any; globalLayout?: any }) => {
  const [clientCpu, setClientCpu] = React.useState(42);
  const [clientRam, setClientRam] = React.useState(58.3);
  const [clientPing, setClientPing] = React.useState(15);
  const [clientTickets, setClientTickets] = React.useState<any[]>([
    { id: 101, subject: "Need custom F&B recipe adjustments on Z-29", priority: "Medium", status: "In-Progress", date: "2026-06-05" },
    { id: 102, subject: "AC failing in Villa 05 - Grid strobe check", priority: "High", status: "Resolved", date: "2026-06-06" }
  ]);
  const [clientFeatures, setClientFeatures] = React.useState<any[]>([]);
  
  const [ticketSubject, setTicketSubject] = React.useState("");
  const [ticketPriority, setTicketPriority] = React.useState("Medium");
  const [ticketDesc, setTicketDesc] = React.useState("");
  const [featureRequestText, setFeatureRequestText] = React.useState("");

  React.useEffect(() => {
    const interval = setInterval(() => {
      setClientCpu((prev) => {
        const change = Math.floor(Math.random() * 9) - 4;
        return Math.min(Math.max(prev + change, 20), 80);
      });
      setClientRam((prev) => {
        const change = parseFloat((Math.random() * 0.4 - 0.2).toFixed(1));
        return Math.min(Math.max(prev + change, 55), 72);
      });
      setClientPing((prev) => {
        const change = Math.floor(Math.random() * 3) - 1;
        return Math.min(Math.max(prev + change, 10), 28);
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketSubject.trim()) return;
    const newTicket = {
      id: Math.floor(100 + Math.random() * 900),
      subject: ticketSubject,
      priority: ticketPriority,
      status: "Open",
      date: new Date().toISOString().split("T")[0]
    };
    setClientTickets(prev => [newTicket, ...prev]);
    setTicketSubject("");
    setTicketDesc("");
  };

  const handleRequestFeature = (e: React.FormEvent) => {
    e.preventDefault();
    if (!featureRequestText.trim()) return;
    const newRequest = {
      id: Math.floor(1000 + Math.random() * 9000),
      request: featureRequestText,
      tokenCost: 1,
      status: "Submitted"
    };
    setClientFeatures(prev => [newRequest, ...prev]);
    setFeatureRequestText("");
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300 text-left">
      <div className="p-3 border-b border-white/10 flex justify-between items-center bg-black/60 rounded-xl mb-4">
        <div>
          <h2 className="text-md font-bold font-orbitron text-white uppercase tracking-wider">{comp.title}</h2>
          <p className="text-[11px] text-gray-400 mt-0.5">{comp.subtitle}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 @md:grid-cols-3 gap-6">
        <div className="glass-panel p-5 rounded-2xl border border-white/5 flex flex-col justify-between h-32 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-16 h-16 bg-cyan-500/5 rounded-full blur-lg pointer-events-none" />
          <div className="flex justify-between items-center text-[10px] font-orbitron font-bold text-gray-500 uppercase tracking-widest">
            <span>PROC CORE LOAD</span>
            <Icons.Cpu className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-white font-orbitron">{clientCpu}%</span>
            <span className="text-[9px] text-gray-500 block font-mono">24 SOVEREIGN NODES</span>
          </div>
          <div className="h-1 bg-black/60 rounded-full overflow-hidden border border-white/5 mt-3">
            <div className="h-full bg-cyan-400 transition-all duration-1000" style={{ width: `${clientCpu}%` }} />
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-white/5 flex flex-col justify-between h-32 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-16 h-16 bg-pink-500/5 rounded-full blur-lg pointer-events-none" />
          <div className="flex justify-between items-center text-[10px] font-orbitron font-bold text-gray-500 uppercase tracking-widest">
            <span>MEMO ARRAY USE</span>
            <Icons.Database className="w-4 h-4 text-pink-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-white font-orbitron">{clientRam.toFixed(1)} GB</span>
            <span className="text-[9px] text-gray-500 block font-mono">OF 128GB SYSTEM ECC</span>
          </div>
          <div className="h-1 bg-black/60 rounded-full overflow-hidden border border-white/5 mt-3">
            <div className="h-full bg-pink-500 transition-all duration-1000" style={{ width: `${(clientRam / 1.28).toFixed(1)}%` }} />
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-white/5 flex flex-col justify-between h-32 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-16 h-16 bg-amber-500/5 rounded-full blur-lg pointer-events-none" />
          <div className="flex justify-between items-center text-[10px] font-orbitron font-bold text-gray-500 uppercase tracking-widest">
            <span>SIGNI PING LATENCY</span>
            <Icons.Activity className="w-4 h-4 text-amber-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-white font-orbitron">{clientPing} ms</span>
            <span className="text-[9px] text-gray-500 block font-mono">GAAP LEDGER SYNC TIME</span>
          </div>
          <div className="h-1 bg-black/60 rounded-full overflow-hidden border border-white/5 mt-3">
            <div className="h-full bg-amber-500 transition-all duration-1000" style={{ width: `${(clientPing * 3.5).toFixed(1)}%` }} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 @lg:grid-cols-2 gap-6">
        <div className="glass-panel p-6 rounded-2xl border border-white/5">
          <h3 className="text-sm font-bold font-orbitron text-white uppercase tracking-widest mb-4">
            Active System Support Tickets
          </h3>
          <form onSubmit={handleCreateTicket} className="space-y-3 mb-6">
            <input
              type="text"
              placeholder="Ticket Subject..."
              value={ticketSubject}
              onChange={(e) => setTicketSubject(e.target.value)}
              className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400/50"
            />
            <div className="grid grid-cols-2 gap-2">
              <select
                value={ticketPriority}
                onChange={(e) => setTicketPriority(e.target.value)}
                className="bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400/50 font-orbitron"
              >
                <option value="Low">Low Priority</option>
                <option value="Medium">Medium Priority</option>
                <option value="High">High Priority</option>
                <option value="Critical">Critical</option>
              </select>
              <button
                type="submit"
                className="bg-cyan-500 hover:bg-cyan-400 text-black font-orbitron font-bold text-xs rounded-xl transition-all"
              >
                OPEN NEW TICKET
              </button>
            </div>
          </form>

          <div className="space-y-2.5 max-h-[250px] overflow-y-auto pr-1">
            {clientTickets.map((t) => (
              <div key={t.id} className="bg-black/40 p-3 rounded-xl border border-white/5 flex justify-between items-center text-xs">
                <div>
                  <div className="font-semibold text-white font-orbitron flex items-center gap-2">
                    <span className="text-[10px] text-gray-500">#{t.id}</span>
                    <span className="truncate max-w-[200px]">{t.subject}</span>
                  </div>
                  <span className="text-[9px] text-gray-500 mt-1 block">Opened: {t.date}</span>
                </div>
                <div className="flex gap-2 font-orbitron">
                  <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded ${
                    t.priority === "Critical" ? "bg-rose-500/10 text-rose-400 border border-rose-500/20" :
                    t.priority === "High" ? "bg-pink-500/10 text-pink-400 border border-pink-500/20" :
                    "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                  }`}>{t.priority}</span>
                  <span className="text-[8px] font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-400/20 px-1.5 py-0.5 rounded">{t.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-white/5">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-bold font-orbitron text-white uppercase tracking-widest">
              Sovereign Feature Requests
            </h3>
            <span className="text-[9px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-0.5 rounded font-orbitron font-bold">1 TOKEN ACTIVE</span>
          </div>

          <form onSubmit={handleRequestFeature} className="space-y-3 mb-6">
            <textarea
              placeholder="Describe the custom feature you want our AGI programmers to build..."
              value={featureRequestText}
              onChange={(e) => setFeatureRequestText(e.target.value)}
              rows={2}
              className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400/50 resize-none font-sans"
            />
            <button
              type="submit"
              className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-orbitron font-bold text-xs py-2.5 rounded-xl transition-all"
            >
              SUBMIT SPECIFICATION (1 TOKEN)
            </button>
          </form>

          <div className="space-y-2.5 max-h-[200px] overflow-y-auto pr-1">
            {clientFeatures.length === 0 ? (
              <div className="text-center py-6 text-xs text-gray-600 font-orbitron">NO ACTIVE FEATURE SPECIFICATIONS SUBMITTED</div>
            ) : (
              clientFeatures.map((f) => (
                <div key={f.id} className="bg-black/40 p-3 rounded-xl border border-white/5 flex justify-between items-center text-xs">
                  <div>
                    <div className="font-semibold text-white font-orbitron flex items-center gap-2">
                      <span className="text-[10px] text-gray-500">#{f.id}</span>
                      <span className="truncate max-w-[200px]">{f.request}</span>
                    </div>
                    <span className="text-[9px] text-gray-500 mt-1 block">Cost: {f.tokenCost} Custom Token</span>
                  </div>
                  <span className="text-[8px] font-orbitron font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20 px-1.5 py-0.5 rounded">{f.status}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// BLOG SHOWCASE CONTAINER
// ─────────────────────────────────────────────────────────────────────────────

const BlogShowcaseComponent = ({ comp, index, styles, globalLayout }: { comp: any; index: number; styles: any; globalLayout?: GeneratedLayout }) => {
  const blogs = globalLayout?.blogs || [];
  const featuredBlog = blogs[0];

  if (!featuredBlog) {
    return (
      <section className="glass-panel rounded-2xl p-8 mb-8 border border-white/5 text-center">
        <span className="text-xs text-gray-500 font-orbitron">NO INSIGHTS SEEDED</span>
      </section>
    );
  }

  const imagesArr = (featuredBlog as any)?.images || (featuredBlog as any)?.imageUrls;
  const blogImages = imagesArr && imagesArr.length > 0 ? imagesArr : [
    "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1000&auto=format&fit=crop"
  ];

  const renderRichContent = (text: string) => {
    if (!text) return "";
    const keywordMap: Record<string, string> = {
      "PMS": "Z-01",
      "Property Management System": "Z-01",
      "POS": "Z-06",
      "Point of Sale": "Z-06",
      "F&B": "Z-07",
      "Food & Beverage": "Z-07",
      "HR MANAGEMENT": "Z-16",
      "HR": "Z-16",
      "Accounting": "Z-11",
      "ERP": "Z-11",
      "Procurement": "Z-13",
      "Inventory": "Z-12",
      "Analytics": "Z-24"
    };
    
    let formatted = text;
    const sortedKeywords = Object.keys(keywordMap).sort((a, b) => b.length - a.length);
    sortedKeywords.forEach((keyword) => {
      const code = keywordMap[keyword];
      const regex = new RegExp(`\\b(${keyword})\\b`, "gi");
      formatted = formatted.replace(regex, `<a href="#" data-zone="${code}" class="text-cyan-400 hover:text-cyan-300 underline font-semibold transition-colors">$1</a>`);
    });
    
    return (
      <div 
        dangerouslySetInnerHTML={{ __html: formatted }} 
        onClick={(e) => {
          const target = e.target as HTMLElement;
          if (target.tagName === "A" && target.getAttribute("data-zone")) {
            e.preventDefault();
            const zoneCode = target.getAttribute("data-zone");
            window.dispatchEvent(new CustomEvent("miracle-show-zone", { detail: zoneCode }));
          }
        }} 
      />
    );
  };

  const alignClass = comp.alignText === 'center' ? 'text-center items-center' : comp.alignText === 'right' ? 'text-right items-end' : 'text-left items-start';

  return (
    <section className={`glass-panel rounded-2xl mb-8 border transition-all duration-300 ${styles.border} ${styles.shadow} ${comp.paddingY || "p-6 @md:p-8"} ${comp.maxWidth || ""} mx-auto w-full`}>
      <div className="grid grid-cols-1 @lg:grid-cols-12 gap-8 items-stretch">
        <div className={`@lg:col-span-7 flex flex-col justify-between ${alignClass} space-y-4`}>
          <div className="space-y-3 w-full">
            <div className="flex items-center gap-2">
              <TypoElement as="span" className={`text-[10px] font-semibold px-2.5 py-1 rounded ${styles.badge}`} comp={comp} globalLayout={globalLayout}>
                FEATURED INSIGHT
              </TypoElement>
              <span className="text-[10px] text-gray-500 font-orbitron uppercase tracking-widest">{featuredBlog.category}</span>
            </div>
            <h2 className="text-xl @md:text-3xl font-extrabold font-orbitron text-white leading-snug">
              {featuredBlog.title}
            </h2>
            <p className="text-gray-500 font-mono text-[9px] uppercase tracking-wider">
              PUBLISHED: {featuredBlog.publishedDate || "2026-06-09"}
            </p>
            <div className="text-gray-300 text-xs @md:text-sm leading-relaxed space-y-3 pt-2">
              {renderRichContent(featuredBlog.summary || (featuredBlog.content ? (featuredBlog.content.slice(0, 320) + "...") : ""))}
            </div>
          </div>
          
          <div className="pt-6 flex flex-wrap gap-4 items-center justify-between border-t border-white/5 mt-auto w-full">
            <button
              onClick={() => window.dispatchEvent(new CustomEvent("miracle-navigate", { detail: "blog" }))}
              className={`px-5 py-2.5 border rounded-lg text-xs font-bold font-orbitron transition-all ${styles.button}`}
            >
              EXPLORE ALL INSIGHTS
            </button>
            <div className="flex gap-3 text-gray-500 text-[10px] font-orbitron uppercase tracking-wider">
              <span>READ TIME: 5 MIN</span>
              <span>|</span>
              <span>SOVEREIGN CORE</span>
            </div>
          </div>
        </div>

        <div className="@lg:col-span-5 bg-black/30 rounded-2xl relative h-[300px] @lg:h-auto overflow-hidden min-h-[350px] group border border-white/5 shadow-inner">
          <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black via-black/40 to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black via-black/40 to-transparent z-10 pointer-events-none" />
          
          <div className="relative w-full h-full flex flex-col items-center justify-center mask-image-vertical-fade">
            <div className="absolute w-full animate-[marquee-vertical_40s_linear_infinite] group-hover:[animation-play-state:paused] flex flex-col pt-4">
              {[...blogImages, ...blogImages, ...blogImages].map((url: string, i: number) => (
                <div key={i} className="w-full h-[180px] p-2 shrink-0">
                  <FuturisticImage 
                    src={resolveDirectImageUrl(url)} 
                    alt="Marquee Visual"
                    className="w-full h-full object-cover rounded-xl border border-white/10 opacity-70 group-hover:opacity-100 transition-all duration-300"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

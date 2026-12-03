// ==========================================
// Scientific and UI SVG Icons Library
// Crisp, lightweight, inline vector icons
// ==========================================

const Icons = {
  // Navigation & General UI
  Home: ({ size = 20, className = "" }) => React.createElement('svg', {
    width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
    strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", className
  }, React.createElement('path', { d: "m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" }),
     React.createElement('polyline', { points: "9 22 9 12 15 12 15 22" })),

  BookOpen: ({ size = 20, className = "" }) => React.createElement('svg', {
    width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
    strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", className
  }, React.createElement('path', { d: "M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" }),
     React.createElement('path', { d: "M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" })),

  HelpCircle: ({ size = 20, className = "" }) => React.createElement('svg', {
    width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
    strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", className
  }, React.createElement('circle', { cx: 12, cy: 12, r: 10 }),
     React.createElement('path', { d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" }),
     React.createElement('line', { x1: 12, y1: 17, x2: "12.01", y2: 17 })),

  Activity: ({ size = 20, className = "" }) => React.createElement('svg', {
    width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
    strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", className
  }, React.createElement('polyline', { points: "22 12 18 12 15 21 9 3 6 12 2 12" })),

  Users: ({ size = 20, className = "" }) => React.createElement('svg', {
    width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
    strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", className
  }, React.createElement('path', { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" }),
     React.createElement('circle', { cx: 9, cy: 7, r: 4 }),
     React.createElement('path', { d: "M22 21v-2a4 4 0 0 0-3-3.87" }),
     React.createElement('path', { d: "M16 3.13a4 4 0 0 1 0 7.75" })),

  Search: ({ size = 20, className = "" }) => React.createElement('svg', {
    width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
    strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", className
  }, React.createElement('circle', { cx: 11, cy: 11, r: 8 }),
     React.createElement('line', { x1: 21, y1: 21, x2: 16.65, y2: 16.65 })),

  Moon: ({ size = 20, className = "" }) => React.createElement('svg', {
    width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
    strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", className
  }, React.createElement('path', { d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" })),

  Sun: ({ size = 20, className = "" }) => React.createElement('svg', {
    width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
    strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", className
  }, React.createElement('circle', { cx: 12, cy: 12, r: 4 }),
     React.createElement('line', { x1: 12, y1: 2, x2: 12, y2: 4 }),
     React.createElement('line', { x1: 12, y1: 20, x2: 12, y2: 22 }),
     React.createElement('line', { x1: 4.93, y1: 4.93, x2: 6.34, y2: 6.34 }),
     React.createElement('line', { x1: 17.66, y1: 17.66, x2: 19.07, y2: 19.07 }),
     React.createElement('line', { x1: 2, y1: 12, x2: 4, y2: 12 }),
     React.createElement('line', { x1: 20, y1: 12, x2: 22, y2: 12 }),
     React.createElement('line', { x1: 4.93, y1: 19.07, x2: 6.34, y2: 17.66 }),
     React.createElement('line', { x1: 17.66, y1: 6.34, x2: 19.07, y2: 4.93 })),

  Menu: ({ size = 24, className = "" }) => React.createElement('svg', {
    width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
    strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", className
  }, React.createElement('line', { x1: 4, y1: 12, x2: 20, y2: 12 }),
     React.createElement('line', { x1: 4, y1: 6, x2: 20, y2: 6 }),
     React.createElement('line', { x1: 4, y1: 18, x2: 20, y2: 18 })),

  X: ({ size = 24, className = "" }) => React.createElement('svg', {
    width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
    strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", className
  }, React.createElement('line', { x1: 18, y1: 6, x2: 6, y2: 18 }),
     React.createElement('line', { x1: 6, y1: 6, x2: 18, y2: 18 })),

  // Scientific Icons
  Dna: ({ size = 20, className = "" }) => React.createElement('svg', {
    width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
    strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", className
  }, React.createElement('path', { d: "M2 15c6.667-6 13.333 0 20-6" }),
     React.createElement('path', { d: "M9 22c1.798-1.998 2.518-3.995 2.807-5.993" }),
     React.createElement('path', { d: "M15 2c-1.798 1.998-2.518 3.995-2.807 5.993" }),
     React.createElement('path', { d: "m17 6-2.5-2.5" }),
     React.createElement('path', { d: "m14 8-4-4" }),
     React.createElement('path', { d: "m7 18 2.5 2.5" }),
     React.createElement('path', { d: "m3.5 14.5 4 4" }),
     React.createElement('path', { d: "m20 9.5-4-4" }),
     React.createElement('path', { d: "m10 19.5-4-4" })),

  Leaf: ({ size = 20, className = "" }) => React.createElement('svg', {
    width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
    strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", className
  }, React.createElement('path', { d: "M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" }),
     React.createElement('path', { d: "M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" })),

  Flask: ({ size = 20, className = "" }) => React.createElement('svg', {
    width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
    strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", className
  }, React.createElement('path', { d: "M10 2v7.31L4.12 19.3A2 2 0 0 0 5.8 22h12.4a2 2 0 0 0 1.68-2.7L14 9.31V2" }),
     React.createElement('path', { d: "M8.5 2h7" }),
     React.createElement('path', { d: "M7 16h10" })),

  Zap: ({ size = 20, className = "" }) => React.createElement('svg', {
    width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
    strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", className
  }, React.createElement('polygon', { points: "13 2 3 14 12 14 11 22 21 10 12 10 13 2" })),

  Globe: ({ size = 20, className = "" }) => React.createElement('svg', {
    width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
    strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", className
  }, React.createElement('circle', { cx: 12, cy: 12, r: 10 }),
     React.createElement('line', { x1: 2, y1: 12, x2: 22, y2: 12 }),
     React.createElement('path', { d: "M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" })),

  Atom: ({ size = 20, className = "" }) => React.createElement('svg', {
    width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
    strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", className
  }, React.createElement('circle', { cx: 12, cy: 12, r: 1 }),
     React.createElement('path', { d: "M20.2 20.2c2.4-2.4 2.4-6.3 0-8.7s-6.3-2.4-8.7 0-2.4 6.3 0 8.7 6.3 2.4 8.7 0Z" }),
     React.createElement('path', { d: "M3.8 3.8c-2.4 2.4-2.4 6.3 0 8.7s6.3 2.4 8.7 0 2.4-6.3 0-8.7-6.3-2.4-8.7 0Z" })),

  Rocket: ({ size = 20, className = "" }) => React.createElement('svg', {
    width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
    strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", className
  }, React.createElement('path', { d: "M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" }),
     React.createElement('path', { d: "m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" }),
     React.createElement('path', { d: "M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" }),
     React.createElement('path', { d: "M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" })),

  CheckCircle: ({ size = 20, className = "" }) => React.createElement('svg', {
    width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
    strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", className
  }, React.createElement('path', { d: "M22 11.08V12a10 10 0 1 1-5.93-9.14" }),
     React.createElement('polyline', { points: "22 4 12 14.01 9 11.01" })),

  Award: ({ size = 20, className = "" }) => React.createElement('svg', {
    width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
    strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", className
  }, React.createElement('circle', { cx: 12, cy: 8, r: 6 }),
     React.createElement('path', { d: "M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" })),

  Clock: ({ size = 16, className = "" }) => React.createElement('svg', {
    width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
    strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", className
  }, React.createElement('circle', { cx: 12, cy: 12, r: 10 }),
     React.createElement('polyline', { points: "12 6 12 12 16 14" })),

  ArrowRight: ({ size = 18, className = "" }) => React.createElement('svg', {
    width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
    strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", className
  }, React.createElement('line', { x1: 5, y1: 12, x2: 19, y2: 12 }),
     React.createElement('polyline', { points: "12 5 19 12 12 19" })),

  ChevronRight: ({ size = 18, className = "" }) => React.createElement('svg', {
    width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
    strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", className
  }, React.createElement('polyline', { points: "9 18 15 12 9 6" })),

  ChevronLeft: ({ size = 18, className = "" }) => React.createElement('svg', {
    width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
    strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", className
  }, React.createElement('polyline', { points: "15 18 9 12 15 6" })),

  RefreshCw: ({ size = 18, className = "" }) => React.createElement('svg', {
    width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
    strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", className
  }, React.createElement('polyline', { points: "23 4 23 10 17 10" }),
     React.createElement('polyline', { points: "1 20 1 14 7 14" }),
     React.createElement('path', { d: "M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" })),

  ExternalLink: ({ size = 16, className = "" }) => React.createElement('svg', {
    width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
    strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", className
  }, React.createElement('path', { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" }),
     React.createElement('polyline', { points: "15 3 21 3 21 9" }),
     React.createElement('line', { x1: 10, y1: 14, x2: 21, y2: 3 })),

  Bookmark: ({ size = 18, className = "" }) => React.createElement('svg', {
    width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
    strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", className
  }, React.createElement('path', { d: "m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" })),

  Sparkles: ({ size = 18, className = "" }) => React.createElement('svg', {
    width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
    strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", className
  }, React.createElement('path', { d: "m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" }),
     React.createElement('path', { d: "M5 3v4" }),
     React.createElement('path', { d: "M19 17v4" }),
     React.createElement('path', { d: "M3 5h4" }),
     React.createElement('path', { d: "M17 19h4" })),

  Share2: ({ size = 18, className = "" }) => React.createElement('svg', {
    width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
    strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", className
  }, React.createElement('circle', { cx: 18, cy: 5, r: 3 }),
     React.createElement('circle', { cx: 6, cy: 12, r: 3 }),
     React.createElement('circle', { cx: 18, cy: 19, r: 3 }),
     React.createElement('line', { x1: 8.59, y1: 13.51, x2: 15.42, y2: 17.49 }),
     React.createElement('line', { x1: 15.41, y1: 6.51, x2: 8.59, y2: 10.49 })),

  CloudRain: ({ size = 18, className = "" }) => React.createElement('svg', {
    width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
    strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", className
  }, React.createElement('path', { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" }),
     React.createElement('path', { d: "M16 14v6" }),
     React.createElement('path', { d: "M8 14v6" }),
     React.createElement('path', { d: "M12 16v6" })),

  Maximize2: ({ size = 18, className = "" }) => React.createElement('svg', {
    width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
    strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", className
  }, React.createElement('polyline', { points: "15 3 21 3 21 9" }),
     React.createElement('polyline', { points: "9 21 3 21 3 15" }),
     React.createElement('line', { x1: 21, y1: 3, x2: 14, y2: 10 }),
     React.createElement('line', { x1: 3, y1: 21, x2: 10, y2: 14 })),

  Minimize2: ({ size = 18, className = "" }) => React.createElement('svg', {
    width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
    strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", className
  }, React.createElement('polyline', { points: "4 14 10 14 10 20" }),
     React.createElement('polyline', { points: "20 10 14 10 14 4" }),
     React.createElement('line', { x1: 14, y1: 10, x2: 21, y2: 3 }),
     React.createElement('line', { x1: 3, y1: 21, x2: 10, y2: 14 }))
};

if (typeof window !== 'undefined') {
  window.Icons = Icons;
}

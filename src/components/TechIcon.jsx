import {
  Atom,
  Braces,
  Cloud,
  Code2,
  Cpu,
  Database,
  Flame,
  GitBranch,
  Globe,
  Layers,
  LayoutGrid,
  Palette,
  Server,
  Smartphone,
  Sparkles,
  Terminal,
  Train,
  Triangle,
} from 'lucide-react';

const COLOR_CLASSES = {
  html5: 'text-[#8C3E22]',
  css3: 'text-[#2B4C7E]',
  javascript: 'text-[#8A6D1B]',
  react: 'text-[#1F5F7A]',
  bootstrap: 'text-[#4F3F73]',
  mui: 'text-[#26537E]',
  'react-native': 'text-[#1F362C]',
  expo: 'text-[#1D1E20]',
  nodejs: 'text-[#2D5A3D]',
  express: 'text-[#2A2C2F]',
  mongodb: 'text-[#2E5E43]',
  firebase: 'text-[#9E5A14]',
  git: 'text-[#8A3B28]',
  vscode: 'text-[#23537D]',
  netlify: 'text-[#1D5E5C]',
  vercel: 'text-[#141414]',
  railway: 'text-[#322E3D]',
  ai: 'text-[#1F362C]',
};

const ICON_COMPONENTS = {
  html5: Code2,
  css3: Palette,
  javascript: Braces,
  react: Atom,
  bootstrap: LayoutGrid,
  mui: Layers,
  'react-native': Smartphone,
  expo: Smartphone,
  nodejs: Cpu,
  express: Server,
  mongodb: Database,
  firebase: Flame,
  git: GitBranch,
  vscode: Terminal,
  netlify: Globe,
  vercel: Triangle,
  railway: Train,
  ai: Sparkles,
};

export function TechIcon({ name, className = 'w-4 h-4', monochrome = false }) {
  const toneClass = monochrome ? 'text-current' : COLOR_CLASSES[name] || 'text-[#141414]';

  if (name === 'react' || name === 'react-native') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className={`${className} ${toneClass}`}
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
      </svg>
    );
  }

  const IconComponent = ICON_COMPONENTS[name] || Cloud;
  return (
    <IconComponent
      className={`${className} ${toneClass}`}
      strokeWidth={1.6}
      aria-hidden="true"
    />
  );
}

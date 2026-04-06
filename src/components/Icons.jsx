const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: "h-5 w-5",
};

export function SearchIcon(props) {
  return <svg {...iconProps} {...props}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>;
}

export function StarIcon(props) {
  return <svg {...iconProps} {...props}><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.2 6.4 20.2l1.1-6.2L3 9.6l6.2-.9L12 3Z" /></svg>;
}

export function PlayIcon(props) {
  return <svg {...iconProps} {...props}><path d="M8 6.5v11l9-5.5-9-5.5Z" /></svg>;
}

export function BrainIcon(props) {
  return <svg {...iconProps} {...props}><path d="M10 3.5A3.5 3.5 0 0 0 6.5 7v.2A3.7 3.7 0 0 0 4 10.8c0 1.4.8 2.6 2 3.2V15a3.5 3.5 0 0 0 3.5 3.5H12" /><path d="M14 3.5A3.5 3.5 0 0 1 17.5 7v.2a3.7 3.7 0 0 1 2.5 3.6c0 1.4-.8 2.6-2 3.2V15A3.5 3.5 0 0 1 14.5 18.5H12" /><path d="M12 6v12" /></svg>;
}

export function CertificateIcon(props) {
  return <svg {...iconProps} {...props}><path d="M7 4h10v11H7z" /><path d="m10 15 2 5 2-5" /><path d="M9.5 8.5h5" /><path d="M9.5 11.5h3" /></svg>;
}

export function GlobeIcon(props) {
  return <svg {...iconProps} {...props}><circle cx="12" cy="12" r="9" /><path d="M3 12h18" /><path d="M12 3a15 15 0 0 1 0 18" /><path d="M12 3a15 15 0 0 0 0 18" /></svg>;
}

export function BriefcaseIcon(props) {
  return <svg {...iconProps} {...props}><rect x="3" y="7" width="18" height="12" rx="2" /><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7" /><path d="M3 11.5h18" /></svg>;
}

export function CodeIcon(props) {
  return <svg {...iconProps} {...props}><path d="m8 8-4 4 4 4" /><path d="m16 8 4 4-4 4" /><path d="m14 5-4 14" /></svg>;
}

export function CameraIcon(props) {
  return <svg {...iconProps} {...props}><rect x="3" y="6" width="18" height="14" rx="3" /><circle cx="12" cy="13" r="3.5" /><path d="M8 6l1.2-2h5.6L16 6" /></svg>;
}

export function ChartIcon(props) {
  return <svg {...iconProps} {...props}><path d="M4 19h16" /><path d="M7 16V9" /><path d="M12 16V5" /><path d="M17 16v-6" /></svg>;
}

export function PenToolIcon(props) {
  return <svg {...iconProps} {...props}><path d="m12 19-7-7 9.5-9.5a2.1 2.1 0 0 1 3 0l4 4a2.1 2.1 0 0 1 0 3L12 19Z" /><path d="m18 9 3 3" /><path d="M5 12 3 21l9-2" /></svg>;
}

export function SparklesIcon(props) {
  return <svg {...iconProps} {...props}><path d="m12 3 1.3 3.7L17 8l-3.7 1.3L12 13l-1.3-3.7L7 8l3.7-1.3L12 3Z" /><path d="m18.5 13 .8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z" /><path d="m5.5 14 .8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z" /></svg>;
}

export function MenuIcon(props) {
  return <svg {...iconProps} {...props}><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></svg>;
}

export function SunIcon(props) {
  return <svg {...iconProps} {...props}><circle cx="12" cy="12" r="4" /><path d="M12 2v2.5" /><path d="M12 19.5V22" /><path d="M4.9 4.9 6.7 6.7" /><path d="m17.3 17.3 1.8 1.8" /><path d="M2 12h2.5" /><path d="M19.5 12H22" /><path d="m4.9 19.1 1.8-1.8" /><path d="m17.3 6.7 1.8-1.8" /></svg>;
}

export function MoonIcon(props) {
  return <svg {...iconProps} {...props}><path d="M20 14.5A7.5 7.5 0 1 1 9.5 4 6.5 6.5 0 0 0 20 14.5Z" /></svg>;
}

export function ArrowRightIcon(props) {
  return <svg {...iconProps} {...props}><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg>;
}

export function UsersIcon(props) {
  return <svg {...iconProps} {...props}><path d="M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" /><circle cx="9.5" cy="8" r="3" /><path d="M20 21v-2a4 4 0 0 0-3-3.9" /><path d="M16.5 5.1a3 3 0 0 1 0 5.8" /></svg>;
}

export function InfinityIcon(props) {
  return <svg {...iconProps} {...props}><path d="M18.5 8.5c-2 0-3.2 1.5-6.5 5s-4.5 5-6.5 5a3.5 3.5 0 1 1 0-7c2 0 3.2 1.5 6.5 5s4.5 5 6.5 5a3.5 3.5 0 1 0 0-7Z" /></svg>;
}

export function QuoteIcon(props) {
  return <svg {...iconProps} {...props}><path d="M10 11H6.5A2.5 2.5 0 0 1 9 8.5V7A4 4 0 0 0 5 11v6h5v-6Z" /><path d="M19 11h-3.5A2.5 2.5 0 0 1 18 8.5V7a4 4 0 0 0-4 4v6h5v-6Z" /></svg>;
}

export function LinkedinIcon(props) {
  return <svg {...iconProps} {...props}><path d="M7 9v8" /><path d="M7 6.5A.5.5 0 1 0 7 5.5a.5.5 0 0 0 0 1Z" /><path d="M12 17V9" /><path d="M12 12a3 3 0 0 1 6 0v5" /></svg>;
}

export function TwitterIcon(props) {
  return <svg {...iconProps} {...props}><path d="M22 5.8c-.7.3-1.5.5-2.3.6a4 4 0 0 0 1.7-2.2 7.9 7.9 0 0 1-2.5 1 4 4 0 0 0-6.8 3.6 11.3 11.3 0 0 1-8.2-4.1 4 4 0 0 0 1.2 5.3A4 4 0 0 1 3.8 9v.1a4 4 0 0 0 3.2 3.9 4 4 0 0 1-1.8.1 4 4 0 0 0 3.7 2.8A8 8 0 0 1 3 18.1 11.3 11.3 0 0 0 9.1 20c7.3 0 11.5-6.2 11.3-11.7A8 8 0 0 0 22 5.8Z" /></svg>;
}

export function InstagramIcon(props) {
  return <svg {...iconProps} {...props}><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="3.5" /><path d="M17.5 6.5h.01" /></svg>;
}

export function CheckIcon(props) {
  return <svg {...iconProps} {...props}><path d="m5 12 4 4L19 6" /></svg>;
}

import React from 'react';

interface IconProps {
  size?: number;
  color?: string;
}

export const RouterIcon: React.FC<IconProps> = ({ size = 32, color = '#4fc3f7' }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <rect x="4" y="16" width="40" height="20" rx="3" stroke={color} strokeWidth="2" fill="none" />
    <circle cx="12" cy="26" r="2" fill={color} />
    <circle cx="20" cy="26" r="2" fill={color} />
    <circle cx="28" cy="26" r="2" fill={color} />
    <line x1="36" y1="22" x2="36" y2="30" stroke={color} strokeWidth="2" />
    <line x1="32" y1="26" x2="40" y2="26" stroke={color} strokeWidth="2" />
    <line x1="10" y1="36" x2="6" y2="42" stroke={color} strokeWidth="2" />
    <line x1="18" y1="36" x2="18" y2="42" stroke={color} strokeWidth="2" />
    <line x1="26" y1="36" x2="26" y2="42" stroke={color} strokeWidth="2" />
    <line x1="34" y1="36" x2="38" y2="42" stroke={color} strokeWidth="2" />
  </svg>
);

export const SwitchIcon: React.FC<IconProps> = ({ size = 32, color = '#81c784' }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <rect x="4" y="14" width="40" height="14" rx="2" stroke={color} strokeWidth="2" fill="none" />
    <rect x="8" y="18" width="4" height="6" rx="1" fill={color} />
    <rect x="14" y="18" width="4" height="6" rx="1" fill={color} />
    <rect x="20" y="18" width="4" height="6" rx="1" fill={color} />
    <rect x="26" y="18" width="4" height="6" rx="1" fill={color} />
    <rect x="32" y="18" width="4" height="6" rx="1" fill={color} />
    <line x1="10" y1="28" x2="10" y2="34" stroke={color} strokeWidth="1.5" />
    <line x1="16" y1="28" x2="16" y2="34" stroke={color} strokeWidth="1.5" />
    <line x1="22" y1="28" x2="22" y2="34" stroke={color} strokeWidth="1.5" />
    <line x1="28" y1="28" x2="28" y2="34" stroke={color} strokeWidth="1.5" />
    <line x1="34" y1="28" x2="34" y2="34" stroke={color} strokeWidth="1.5" />
    <circle cx="40" cy="19" r="1.5" fill="#4caf50" />
  </svg>
);

export const ServerIcon: React.FC<IconProps> = ({ size = 32, color = '#ffb74d' }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <rect x="10" y="4" width="28" height="12" rx="2" stroke={color} strokeWidth="2" fill="none" />
    <rect x="10" y="18" width="28" height="12" rx="2" stroke={color} strokeWidth="2" fill="none" />
    <rect x="10" y="32" width="28" height="12" rx="2" stroke={color} strokeWidth="2" fill="none" />
    <line x1="14" y1="10" x2="30" y2="10" stroke={color} strokeWidth="2" />
    <line x1="14" y1="24" x2="30" y2="24" stroke={color} strokeWidth="2" />
    <circle cx="34" cy="10" r="2" fill="#4caf50" />
    <circle cx="34" cy="24" r="2" fill="#4caf50" />
    <circle cx="34" cy="38" r="2" fill="#4caf50" />
  </svg>
);

export const PCIcon: React.FC<IconProps> = ({ size = 32, color = '#9575cd' }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <rect x="6" y="6" width="36" height="24" rx="2" stroke={color} strokeWidth="2" fill="none" />
    <rect x="10" y="10" width="28" height="16" rx="1" fill={color} fillOpacity="0.15" stroke={color} strokeWidth="1" />
    <rect x="18" y="32" width="12" height="4" fill={color} />
    <rect x="14" y="36" width="20" height="3" rx="1" stroke={color} strokeWidth="1.5" fill="none" />
  </svg>
);

export const FirewallIcon: React.FC<IconProps> = ({ size = 32, color = '#e94560' }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <rect x="8" y="4" width="32" height="40" rx="3" stroke={color} strokeWidth="2" fill="none" />
    <path d="M24 12 L28 16 L28 24 L24 28 L20 24 L20 16 Z" stroke={color} strokeWidth="2" fill={color} fillOpacity="0.2" />
    <line x1="12" y1="34" x2="36" y2="34" stroke={color} strokeWidth="1.5" />
    <circle cx="16" cy="38" r="1.5" fill={color} />
    <circle cx="24" cy="38" r="1.5" fill={color} />
    <circle cx="32" cy="38" r="1.5" fill={color} />
  </svg>
);

export const CloudIcon: React.FC<IconProps> = ({ size = 32, color = '#4dd0e1' }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <path
      d="M12 34 C6 34 2 30 2 24 C2 18 6 14 12 14 C12 8 18 4 24 4 C30 4 36 8 36 14 C42 14 46 18 46 24 C46 30 42 34 36 34 Z"
      stroke={color}
      strokeWidth="2"
      fill={color}
      fillOpacity="0.1"
    />
    <circle cx="20" cy="22" r="2" fill={color} />
    <circle cx="28" cy="22" r="2" fill={color} />
    <path d="M18 28 Q24 32 30 28" stroke={color} strokeWidth="2" fill="none" />
  </svg>
);

export const DatabaseIcon: React.FC<IconProps> = ({ size = 32, color = '#ff8a65' }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="12" rx="16" ry="6" stroke={color} strokeWidth="2" fill="none" />
    <path d="M8 12 L8 36 C8 39.3 15.2 42 24 42 C32.8 42 40 39.3 40 36 L40 12" stroke={color} strokeWidth="2" fill="none" />
    <ellipse cx="24" cy="24" rx="16" ry="6" stroke={color} strokeWidth="1.5" fill="none" opacity="0.5" />
    <ellipse cx="24" cy="36" rx="16" ry="6" stroke={color} strokeWidth="1.5" fill="none" opacity="0.5" />
  </svg>
);

export const LaptopIcon: React.FC<IconProps> = ({ size = 32, color = '#aed581' }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <rect x="8" y="8" width="32" height="22" rx="2" stroke={color} strokeWidth="2" fill="none" />
    <rect x="12" y="12" width="24" height="14" rx="1" fill={color} fillOpacity="0.15" />
    <path d="M4 32 L44 32 L40 38 L8 38 Z" stroke={color} strokeWidth="2" fill="none" />
    <line x1="20" y1="34" x2="28" y2="34" stroke={color} strokeWidth="1.5" />
  </svg>
);

export const PhoneIcon: React.FC<IconProps> = ({ size = 32, color = '#f06292' }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <rect x="14" y="4" width="20" height="40" rx="3" stroke={color} strokeWidth="2" fill="none" />
    <rect x="17" y="10" width="14" height="24" rx="1" fill={color} fillOpacity="0.15" />
    <circle cx="24" cy="38" r="2" stroke={color} strokeWidth="1.5" fill="none" />
    <line x1="20" y1="7" x2="28" y2="7" stroke={color} strokeWidth="1.5" />
  </svg>
);

export const PrinterIcon: React.FC<IconProps> = ({ size = 32, color = '#bcaaa4' }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <rect x="10" y="18" width="28" height="16" rx="2" stroke={color} strokeWidth="2" fill="none" />
    <rect x="14" y="8" width="20" height="12" rx="1" stroke={color} strokeWidth="1.5" fill="none" />
    <rect x="14" y="32" width="20" height="10" rx="1" stroke={color} strokeWidth="1.5" fill="none" />
    <line x1="18" y1="36" x2="30" y2="36" stroke={color} strokeWidth="1.5" />
    <circle cx="34" cy="22" r="1.5" fill="#4caf50" />
  </svg>
);

export const APIcon: React.FC<IconProps> = ({ size = 32, color = '#ce93d8' }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <circle cx="24" cy="28" r="5" stroke={color} strokeWidth="2" fill={color} fillOpacity="0.2" />
    <circle cx="24" cy="28" r="2" fill={color} />
    <path d="M16 20 Q24 12 32 20" stroke={color} strokeWidth="2" fill="none" />
    <path d="M12 16 Q24 6 36 16" stroke={color} strokeWidth="2" fill="none" />
    <path d="M8 12 Q24 0 40 12" stroke={color} strokeWidth="2" fill="none" />
    <line x1="24" y1="33" x2="24" y2="44" stroke={color} strokeWidth="2" />
    <line x1="20" y1="44" x2="28" y2="44" stroke={color} strokeWidth="2" />
  </svg>
);

const iconMap: Record<string, React.FC<IconProps>> = {
  router: RouterIcon,
  switch: SwitchIcon,
  server: ServerIcon,
  pc: PCIcon,
  firewall: FirewallIcon,
  cloud: CloudIcon,
  database: DatabaseIcon,
  laptop: LaptopIcon,
  phone: PhoneIcon,
  printer: PrinterIcon,
  ap: APIcon,
};

export const getDeviceIcon = (type: string, size?: number, color?: string) => {
  const Icon = iconMap[type];
  if (!Icon) return null;
  return <Icon size={size} color={color} />;
};

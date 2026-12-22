import { techIcons as icons } from './techIcons';

// Brand colours too dark to read on the dark surfaces fall back to the ink colour.
function brandColor(hex) {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luminance < 0.28 ? '#F2F2F2' : `#${hex}`;
}

// AWS is not in Simple Icons, so it gets a neutral cloud outline instead of a logo.
const cloud = 'M7 18.5h10.5a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.6 9.1 4.75 4.75 0 0 0 7 18.5z';

export default function TechIcon({ name, size = 16, brand = false, className = '' }) {
  const icon = icons[name];
  if (!icon) {
    return (
      <svg aria-hidden="true" className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
        <path d={cloud} />
      </svg>
    );
  }
  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={brand ? brandColor(icon.hex) : 'currentColor'}
    >
      <path d={icon.path} />
    </svg>
  );
}

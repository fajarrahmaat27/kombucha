export default function WavyDivider({ className = "", fill = "var(--near-black)" }) {
  return (
    <svg 
      className={`w-full h-8 md:h-12 -mb-[1px] ${className}`} 
      preserveAspectRatio="none" 
      viewBox="0 0 1200 120" 
      xmlns="http://www.w3.org/2000/svg"
      fill={fill}
    >
      <path d="M0 0v46.29c47.79 22.2 103.59 32.17 158 28 70.36-5.37 136.33-33.31 206.8-37.5 73.84-4.36 147.54 16.88 218.2 35.26 69.27 18 138.3 24.88 209.4 13.08 36.15-6 69.85-17.84 104.45-29.34C989.49 25 1113-14.29 1200 52.47V0z" />
    </svg>
  );
}

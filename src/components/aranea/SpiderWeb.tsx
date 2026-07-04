import { motion } from "framer-motion";

export function SpiderWebBackground({ className = "" }: { className?: string }) {
  // Radial spider web SVG
  const rings = [80, 160, 240, 320, 400, 480];
  const spokes = 12;
  return (
    <svg
      viewBox="-500 -500 1000 1000"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      aria-hidden
    >
      <defs>
        <radialGradient id="webFade" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F2D2C9" stopOpacity="0.5" />
          <stop offset="60%" stopColor="#E5B7A5" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#E5B7A5" stopOpacity="0" />
        </radialGradient>
      </defs>
      {Array.from({ length: spokes }).map((_, i) => {
        const a = (i / spokes) * Math.PI * 2;
        const x = Math.cos(a) * 500;
        const y = Math.sin(a) * 500;
        return (
          <motion.line
            key={`s-${i}`}
            x1={0}
            y1={0}
            x2={x}
            y2={y}
            stroke="url(#webFade)"
            strokeWidth={0.6}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 2, delay: i * 0.05, ease: "easeOut" }}
          />
        );
      })}
      {rings.map((r, ri) => {
        const pts = Array.from({ length: spokes }).map((_, i) => {
          const a = (i / spokes) * Math.PI * 2;
          return `${Math.cos(a) * r},${Math.sin(a) * r}`;
        });
        return (
          <motion.polygon
            key={`r-${ri}`}
            points={pts.join(" ")}
            fill="none"
            stroke="url(#webFade)"
            strokeWidth={0.5}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 2.5, delay: 0.4 + ri * 0.15, ease: "easeOut" }}
          />
        );
      })}
    </svg>
  );
}

export function Spider({ size = 80 }: { size?: number }) {
  return (
    <motion.svg
      viewBox="-50 -50 100 100"
      width={size}
      height={size}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.2, delay: 0.6 }}
      className="drop-shadow-[0_0_30px_rgba(229,183,165,0.5)]"
    >
      <defs>
        <radialGradient id="spiderBody" cx="50%" cy="40%">
          <stop offset="0%" stopColor="#F2D2C9" />
          <stop offset="70%" stopColor="#E5B7A5" />
          <stop offset="100%" stopColor="#8B5A48" />
        </radialGradient>
      </defs>
      {/* legs */}
      {[
        [-1, -1], [-1, -0.3], [-1, 0.3], [-1, 1],
        [1, -1], [1, -0.3], [1, 0.3], [1, 1],
      ].map(([sx, sy], i) => {
        const x1 = sx * 8;
        const y1 = sy * 4;
        const mx = sx * 24;
        const my = sy * 10 - 6;
        const x2 = sx * 40;
        const y2 = sy * 20 + 4;
        return (
          <motion.path
            key={i}
            d={`M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`}
            stroke="#E5B7A5"
            strokeWidth={1.4}
            fill="none"
            strokeLinecap="round"
            animate={{
              d: [
                `M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`,
                `M ${x1} ${y1} Q ${mx} ${my - 2} ${x2} ${y2 - 2}`,
                `M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`,
              ],
            }}
            transition={{ duration: 4, repeat: Infinity, delay: i * 0.1 }}
          />
        );
      })}
      <ellipse cx="0" cy="-4" rx="7" ry="6" fill="url(#spiderBody)" />
      <ellipse cx="0" cy="6" rx="10" ry="12" fill="url(#spiderBody)" />
      <circle cx="-2.5" cy="-5" r="1" fill="#050505" />
      <circle cx="2.5" cy="-5" r="1" fill="#050505" />
    </motion.svg>
  );
}

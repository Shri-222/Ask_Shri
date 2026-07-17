import { motion, useReducedMotion } from "framer-motion";
import { useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: "primary" | "ghost";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  ariaLabel?: string;
  download?: boolean;
};

export function MagneticButton({
  children,
  onClick,
  href,
  variant = "primary",
  className,
  type = "button",
  disabled,
  ariaLabel,
  download,
}: Props) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMove = (event: React.MouseEvent) => {
    if (reduceMotion) return;
    const element = ref.current;
    if (!element) return;

    const rect = element.getBoundingClientRect();
    setPosition({
      x: (event.clientX - (rect.left + rect.width / 2)) * 0.2,
      y: (event.clientY - (rect.top + rect.height / 2)) * 0.2,
    });
  };

  const reset = () => setPosition({ x: 0, y: 0 });
  const base =
    "relative inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-50";
  const styles =
    variant === "primary"
      ? "text-primary-foreground shadow-elegant"
      : "border border-border bg-card/40 text-foreground hover:bg-card/70";

  const inner = (
    <>
      {variant === "primary" && (
        <span
          aria-hidden
          className="absolute inset-0 rounded-full"
          style={{ backgroundImage: "var(--gradient-accent)" }}
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </>
  );

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      animate={reduceMotion ? undefined : { x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 220, damping: 18, mass: 0.4 }}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          download={download || undefined}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
          aria-label={ariaLabel}
          className={cn(base, styles, className)}
        >
          {inner}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          aria-label={ariaLabel}
          className={cn(base, styles, className)}
        >
          {inner}
        </button>
      )}
    </motion.div>
  );
}

export default MagneticButton;

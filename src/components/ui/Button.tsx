import { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';
import { LuLoader } from 'react-icons/lu';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost' | 'glass';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(({
  className,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  children,
  ...props
}, ref) => {
  const variants = {
    primary: 'bg-gradient-to-br from-cyan-400 via-cyan-500 to-blue-600 text-slate-950 font-semibold tracking-wide hover:from-cyan-300 hover:via-cyan-400 hover:to-blue-500 hover:shadow-[0_0_30px_rgba(34,211,238,0.5)] hover:scale-[1.01] active:scale-[0.97]',
    outline: 'border-2 border-white/10 hover:border-cyan-400/50 text-white hover:bg-cyan-400/5 hover:scale-[1.01] active:scale-[0.97] bg-white/[0.02]',
    ghost: 'hover:bg-cyan-400/10 text-slate-400 hover:text-cyan-400 transition-colors',
    glass: 'bg-white/[0.03] border border-white/10 backdrop-blur-xl hover:bg-white/[0.06] hover:border-white/30 text-white shadow-2xl hover:scale-[1.01] active:scale-[0.97] transition-all duration-700',
  };

  const sizes = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-7 py-3.5 text-sm',
    lg: 'px-10 py-4.5 text-base',
  };

  return (
    <button
      ref={ref}
      className={cn(
        'relative inline-flex items-center justify-center rounded-2xl font-semibold tracking-wide transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] disabled:opacity-50 disabled:cursor-not-allowed group overflow-hidden uppercase select-none',
        variants[variant],
        sizes[size],
        className
      )}
      disabled={isLoading}
      {...props}
    >
      {/* Glass-specific inner highlights */}
      {variant === 'glass' && (
        <>
          <span className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent shadow-[0_1px_10px_rgba(255,255,255,0.2)]" />
        </>
      )}

      {/* Glossy Overlay for Primary */}
      {variant === 'primary' && (
        <span className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
      )}

      {/* Subtle Inner Glow for Outline/Glass */}
      {(variant === 'outline' || variant === 'glass') && (
        <span className="absolute inset-x-0 h-px top-0 bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      )}
      
      {isLoading ? (
        <LuLoader className="mr-2 h-4 w-4 animate-spin text-inherit opacity-70" />
      ) : null}

      <span className={cn(
        "relative z-10 inline-flex items-center justify-center gap-1.5 leading-none transition-transform duration-300",
        !isLoading && "group-hover:scale-[1.02]"
      )}>
        {children}
      </span>

      {/* Background Pulse Effect for Primary */}
      {variant === 'primary' && !isLoading && (
        <span className="absolute inset-0 rounded-2xl bg-cyan-400/20 blur-xl scale-90 group-hover:scale-125 transition-transform duration-700 opacity-0 group-hover:opacity-100 -z-10" />
      )}
    </button>
  );
});

Button.displayName = 'Button';

export default Button;

import { TextareaHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(({
  className,
  label,
  ...props
}, ref) => {
  return (
    <div className="group relative w-full space-y-2">
      {label && (
        <label className="block px-1 text-[10px] font-bold uppercase tracking-[0.15em] text-slate-500 transition-all duration-300 group-focus-within:text-cyan-400 group-focus-within:translate-x-0.5">
          {label}
        </label>
      )}
      <div className="relative overflow-hidden rounded-xl">
        <textarea
          ref={ref}
          className={cn(
            'flex min-h-[160px] w-full rounded-xl border border-white/[0.04] bg-cyan-400/[0.01] px-5 py-4 text-sm text-white placeholder:text-slate-600 backdrop-blur-xl transition-all duration-300 resize-none',
            'hover:bg-white/[0.05] hover:border-white/20',
            'focus:border-cyan-400/50 focus:bg-cyan-100/[0.01] focus:outline-none focus:ring-4 focus:ring-cyan-500/10',
            'disabled:cursor-not-allowed disabled:opacity-50',
            className
          )}
          {...props}
        />
        
        {/* Subtle inner glass highlight */}
        <div className="pointer-events-none absolute inset-0 rounded-xl border border-white/5 opacity-0 transition-opacity duration-500 group-focus-within:opacity-100" />
        
        {/* Animated shine effect on focus */}
        <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/[0.03] to-transparent transition-transform duration-1000 group-focus-within:translate-x-full" />
      </div>
    </div>
  );
});

Textarea.displayName = 'Textarea';

export default Textarea;

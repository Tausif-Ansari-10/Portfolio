import { ReactNode, HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
  hoverable?: boolean;
}

export default function GlassCard({ 
  children, 
  className,
  hoverable = true,
  ...props
}: GlassCardProps) {
  return (
    <div 
      className={cn(
        "relative group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl transition-all duration-500",
        hoverable && "hover:border-cyan-400/30 hover:bg-white/[0.05] hover:shadow-[0_0_40px_rgba(0,212,255,0.1)]",
        className
      )}
      {...props}
    >
      {/* Glossy overlay effect */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
      
      {children}
    </div>
  );
}

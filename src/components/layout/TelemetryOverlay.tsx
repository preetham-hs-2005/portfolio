import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '@/context/ThemeContext';
import { Activity, Zap, Timer, Gauge } from 'lucide-react';

export const TelemetryOverlay = () => {
  const { mode } = useTheme();

  if (mode !== 'f1') return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[100] overflow-hidden">
      {/* Corner Telemetry */}
      <div className="absolute top-24 left-6 space-y-4">
        <Metric icon={<Activity />} label="DRS" value="ACTIVE" color="text-green-500" />
        <Metric icon={<Timer />} label="LAP" value="1:21.034" />
      </div>

      <div className="absolute top-24 right-6 space-y-4">
        <Metric icon={<Gauge />} label="SPD" value="324 km/h" color="text-red-500" />
        <Metric icon={<Zap />} label="ERS" value="98%" />
      </div>

      {/* Red Scan Lines */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,0,0,0.03)_1px,transparent_1px)] bg-[length:100%_4px]" />
      
      {/* Moving Corners */}
      <motion.div
        animate={{ opacity: [0.1, 0.3, 0.1] }}
        transition={{ duration: 0.1, repeat: Infinity }}
        className="absolute inset-0 border-[20px] border-red-600/5 mix-blend-overlay"
      />

      {/* Speed Lines */}
      <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-red-600/10 to-transparent opacity-20" />
    </div>
  );
};

const Metric = ({ icon, label, value, color = "text-white" }: { icon: React.ReactNode; label: string; value: string; color?: string }) => (
  <motion.div
    initial={{ x: -20, opacity: 0 }}
    animate={{ x: 0, opacity: 1 }}
    className="flex items-center gap-3 glass px-4 py-2 rounded-lg border-red-500/20"
  >
    <div className="text-red-500">{icon}</div>
    <div className="flex flex-col">
      <span className="text-[8px] font-bold text-muted-foreground uppercase">{label}</span>
      <span className={cn("text-xs font-mono font-bold tracking-wider", color)}>{value}</span>
    </div>
  </motion.div>
);

import { cn } from '@/lib/utils';
export default TelemetryOverlay;

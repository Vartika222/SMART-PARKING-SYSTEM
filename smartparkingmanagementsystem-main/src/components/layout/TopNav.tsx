import { useState, useEffect } from 'react';
import { AlertTriangle, Sun, Moon } from 'lucide-react';
import { useTheme } from 'next-themes';
import { EmblemOfIndia } from '../EmblemOfIndia';
import { Button } from '../ui/button';

interface TopNavProps {
  isEmergencyMode?: boolean;
}

export const TopNav = ({ isEmergencyMode = false }: TopNavProps) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-IN', {
      weekday: 'short',
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    });
  };

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <header className={`h-16 border-b flex items-center justify-between px-6 ${
      isEmergencyMode 
        ? 'bg-emergency-bg border-emergency-border' 
        : 'bg-card border-border'
    }`}>
      {/* Left: Logo and Department */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 flex items-center justify-center text-primary">
            <EmblemOfIndia size={36} />
          </div>
          <div>
            <h1 className="text-sm font-semibold text-foreground leading-tight">
              Municipal Corporation of Delhi
            </h1>
            <p className="text-xs text-muted-foreground">
              Smart Parking Enforcement Division
            </p>
          </div>
        </div>
      </div>

      {/* Center: Emergency Banner (when active) */}
      {isEmergencyMode && (
        <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-2 bg-status-critical/20 border border-status-critical/50 rounded">
          <AlertTriangle className="w-4 h-4 text-status-critical animate-pulse-critical" />
          <span className="text-sm font-semibold text-status-critical uppercase tracking-wide">
            Emergency Priority Active — Clear Access Required
          </span>
          <AlertTriangle className="w-4 h-4 text-status-critical animate-pulse-critical" />
        </div>
      )}

      {/* Right: Theme Toggle, System Status and Time */}
      <div className="flex items-center gap-6">
        {/* Theme Toggle */}
        {mounted && (
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="h-8 w-8"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </Button>
        )}

        {/* System Status */}
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${
            isEmergencyMode 
              ? 'bg-status-critical animate-pulse-critical' 
              : 'bg-status-success'
          }`} />
          <span className="text-xs font-medium text-muted-foreground">
            {isEmergencyMode ? 'Emergency Mode' : 'All Systems Active'}
          </span>
        </div>

        {/* Divider */}
        <div className="w-px h-8 bg-border" />

        {/* Date & Time */}
        <div className="text-right">
          <p className="text-xs text-muted-foreground">{formatDate(currentTime)}</p>
          <p className="text-sm font-mono font-medium text-foreground">{formatTime(currentTime)}</p>
        </div>
      </div>
    </header>
  );
};

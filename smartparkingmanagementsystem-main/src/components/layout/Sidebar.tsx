import { NavLink, useLocation } from 'react-router-dom';
import { 
  MapPin, 
  AlertTriangle, 
  FileWarning, 
  BarChart3, 
  FolderClock, 
  Settings,
  Flame
} from 'lucide-react';

const navItems = [
  { path: '/', icon: MapPin, label: 'Live Parking Monitor' },
  { path: '/emergency', icon: AlertTriangle, label: 'Emergency Events' },
  { path: '/violations', icon: FileWarning, label: 'Violations & Evidence' },
  { path: '/spillover', icon: Flame, label: 'Spillover Heatmaps' },
  { path: '/contractors', icon: BarChart3, label: 'Contractor Performance' },
  { path: '/logs', icon: FolderClock, label: 'Historical Logs' },
  { path: '/settings', icon: Settings, label: 'System Settings' },
];

export const Sidebar = () => {
  const location = useLocation();

  return (
    <aside className="w-64 bg-sidebar border-r border-sidebar-border flex flex-col">
      {/* Navigation */}
      <nav className="flex-1 py-4 px-3 space-y-1">
        {navItems.map(({ path, icon: Icon, label }) => {
          const isActive = location.pathname === path;
          return (
            <NavLink
              key={path}
              to={path}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                  : 'text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-primary' : ''}`} />
              <span>{label}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-sidebar-border">
        <div className="text-xs text-muted-foreground">
          <p>System Version 2.4.1</p>
          <p className="mt-1">Last Sync: Just now</p>
        </div>
      </div>
    </aside>
  );
};

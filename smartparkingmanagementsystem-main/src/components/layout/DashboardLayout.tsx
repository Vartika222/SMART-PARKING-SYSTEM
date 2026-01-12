import { ReactNode } from 'react';
import { TopNav } from './TopNav';
import { Sidebar } from './Sidebar';

interface DashboardLayoutProps {
  children: ReactNode;
  isEmergencyMode?: boolean;
}

export const DashboardLayout = ({ children, isEmergencyMode = false }: DashboardLayoutProps) => {
  return (
    <div className={`min-h-screen flex flex-col ${isEmergencyMode ? 'emergency-mode' : ''}`}>
      <TopNav isEmergencyMode={isEmergencyMode} />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 overflow-auto scrollbar-thin">
          {children}
        </main>
      </div>
    </div>
  );
};

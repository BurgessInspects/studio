import { SidebarHeader, SidebarMenuButton } from '@/components/ui/sidebar';
import { Home, Settings } from 'lucide-react';

export function DashboardHeader() {
  return (
    <SidebarHeader>
      <div className="flex items-center justify-between">
        <SidebarMenuButton
          className="h-10 text-base"
          tooltip="Home"
          isActive
          asChild
        >
          <a href="#">
            <Home className="size-5" />
            <span className="font-headline font-bold">Burgess AI</span>
          </a>
        </SidebarMenuButton>
        <SidebarMenuButton tooltip="Settings" size="icon" className="size-8">
          <Settings className="size-5" />
        </SidebarMenuButton>
      </div>
    </SidebarHeader>
  );
}

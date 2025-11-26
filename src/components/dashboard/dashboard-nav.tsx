'use client';

import { usePathname } from 'next/navigation';
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { Phone, CalendarCheck, Wrench } from 'lucide-react';

const links = [
  {
    href: '/calls',
    label: 'Calls',
    icon: Phone,
  },
  {
    href: '/bookings',
    label: 'Pending Bookings',
    icon: CalendarCheck,
  },
  {
    href: '/tools',
    label: 'Tool Runner',
    icon: Wrench,
  },
];

export function DashboardNav() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
      {links.map((link) => (
        <SidebarMenuItem key={link.href}>
          <SidebarMenuButton
            asChild
            isActive={pathname === link.href}
            tooltip={link.label}
          >
            <a href={link.href}>
              <link.icon />
              <span>{link.label}</span>
            </a>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}

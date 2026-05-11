import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, RouterLinkActive } from '@angular/router';

export interface NavItem {
  label: string;
  icon: string;
  route: string;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule, RouterLinkActive],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss'],
})
export class SidebarComponent {
  navItems: NavItem[] = [
    { label: 'Dashboard',    icon: 'dashboard',    route: '/dashboard' },
    { label: 'Applications', icon: 'applications', route: '/applications' },
    { label: 'Pipeline',     icon: 'pipeline',     route: '/pipeline' },
    { label: 'Contacts',     icon: 'contacts',     route: '/contacts' },
    { label: 'Calendar',     icon: 'calendar',     route: '/calendar' },
  ];

  bottomItems: NavItem[] = [
    { label: 'Settings', icon: 'settings', route: '/settings' },
    { label: 'Support',  icon: 'support',  route: '/support' },
  ];
}
import { Component } from '@angular/core';
import { Router } from '@angular/router';

interface MenuItem {
  label: string;
  route: string;
  icon: string;
}

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {
  menuItems: MenuItem[] = [
    { label: 'Clientes', route: '/clientes', icon: 'users' },
    { label: 'Cuentas', route: '/cuentas', icon: 'wallet' },
    { label: 'Movimientos', route: '/movimientos', icon: 'exchange' },
    { label: 'Reportes', route: '/reportes', icon: 'chart' }
  ];

  constructor(private router: Router) {}

  isActive(route: string): boolean {
    return this.router.url.includes(route);
  }
}

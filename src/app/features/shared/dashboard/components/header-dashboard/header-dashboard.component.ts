import {
  Component,
  effect,
  HostListener,
  inject,
  input,
  signal,
} from '@angular/core';
import { UserTypes } from '@core/shared/enums/user-types.enum';
import { MenuItem } from 'primeng/api';
import { AvatarModule } from 'primeng/avatar';
import { Menubar } from 'primeng/menubar';
import { AnimateOnScrollModule } from 'primeng/animateonscroll';

interface header {
  title: string;
  subtitle: string;
  periodo: string;
}
interface content {
  firstName: string;
  lastName: string;
  role?: string;
  carrer?: string;
}
@Component({
  selector: 'app-header-dashboard',
  imports: [AvatarModule],
  templateUrl: './header-dashboard.component.html',
  styleUrl: './header-dashboard.component.scss',
})
export class HeaderDashboardComponent {
  items: MenuItem[] | undefined;
  activeSection: string = 'inicio';

  scrollTo(sectionId: string) {
    const element = document.getElementById(sectionId);
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  }
  @HostListener('window:scroll', [])
  onScroll() {
    const sections = [
      'inicio',
      'instalaciones',
      'servicios',
      'nosotros',
      'contacto',
    ];
    for (const section of sections) {
      const el = document.getElementById(section);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= 100 && rect.bottom >= 100) {
          this.activeSection = section;
          break;
        }
      }
    }
  }
}

import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  effect,
  inject,
} from '@angular/core';
import { MenuItem } from 'primeng/api';
import { Router, RouterLink, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { StyleClassModule } from 'primeng/styleclass';
import { AppConfigurator } from '../app.configurator';
import { LayoutService } from '../../service/layout.service';
import { MenuModule } from 'primeng/menu';
import { menuPerfilItems } from './consts/menuPerfilItems.const';
import { MenubarModule } from 'primeng/menubar';
import { AuthStore } from 'src/app/features/auth/store/auth.store';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [
    RouterModule,
    CommonModule,
    StyleClassModule,
    AppConfigurator,
    MenuModule,
    MenubarModule,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './topbar.component.html',
})
export class AppTopbar {
  items!: MenuItem[];
  router = inject(Router);
  mostrarCalendario = false;
  authStore = inject(AuthStore);

  constructor(public layoutService: LayoutService) {}
  get itsLogin() {
    return this.authStore.isLogin();
  }
  toggleDarkMode() {
    this.layoutService.layoutConfig.update((state) => ({
      ...state,
      darkTheme: !state.darkTheme,
    }));
  }

  cerrarSesion() {
    this.router.navigate(['/auth/login']);
    this.authStore.deleteSessionData();
    this.authStore.resetAuth();
  }
  menuPerfilItems = menuPerfilItems(() => this.cerrarSesion());
}

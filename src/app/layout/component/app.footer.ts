import { Component } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-footer',
  template: `<div class="layout-footer">
    CONSULTORIO DR. JOSE ARAUJO Y DRA.
    <a
      href="https://unicesar.edu.co"
      target="_blank"
      rel="noopener noreferrer"
      class="text-primary font-bold hover:underline"
      >Estamos para servirte</a
    >
  </div>`,
})
export class AppFooter {}

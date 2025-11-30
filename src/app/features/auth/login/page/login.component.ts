import {
  Component,
  ElementRef,
  inject,
  signal,
  ViewChild,
} from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../service/auth.service';
import { AuthStore } from '../../store/auth.store';
import { MessageService } from 'primeng/api';
import { Toast } from 'primeng/toast';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink, Toast],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  @ViewChild('loginVideo') videoRef!: ElementRef<HTMLVideoElement>;

  FormLogin: FormGroup;
  private authStore = inject(AuthStore);
  private ruta = inject(Router);
  private form = inject(FormBuilder);
  isLoading = signal<boolean>(false);
  constructor(private messageService: MessageService) {
    this.FormLogin = this.form.group({
      email: ['', Validators.required],
      password: ['', Validators.required],
    });
  }
  ngAfterViewInit() {
    const video = this.videoRef.nativeElement;
    video.muted = true;
    video.play().catch((err) => {
      console.warn('Autoplay falló:', err);
    });
  }

  ngOnInit() {}
  async currentUser() {
    try {
      const data = await this.authStore.currentUser();
      this.authStore.setUser(data.data.user);
      this.authStore.setRol(data.data.user.role);
      this.authStore.setIsLogin();
      this.ruta.navigate(['/']);
    } catch (error) {
      throw error;
    }
  }
  async enviarDatos() {
    try {
      this.isLoading.set(true);
      const data = await this.authStore.login(this.FormLogin.value);
      this.authStore.setToken(data.data.accessToken);
      this.currentUser();
    } catch (error: any) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Warning',
        detail: `${error.error.message}`,
        life: 3000,
      });
    } finally {
      this.isLoading.set(false);
    }
  }

  async onsubmit() {
    if (this.FormLogin.valid) {
      await this.enviarDatos();
    } else {
      this.messageService.add({
        severity: 'info',
        summary: 'Info',
        detail: 'Message Content',
        life: 3000,
      });
    }
  }
}

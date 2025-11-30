import { CommonModule } from '@angular/common';
import { Component, input } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { RippleModule } from 'primeng/ripple';
import { TagModule } from 'primeng/tag';
import { DividerModule } from 'primeng/divider';
import { AvatarModule } from 'primeng/avatar';
import { ubicacion } from '@assets/image/shared';

interface PresentacionDoctor {
  name: string;
  title: string;
  specialties: string[];
  image?: string;
}

interface ContactInfo {
  phone: string;
  email?: string;
  address?: string;
  hours?: string[];
}
@Component({
  selector: 'app-contacto',
  imports: [
    CommonModule,
    ButtonModule,
    CardModule,
    DividerModule,
    RippleModule,
    TagModule,
    AvatarModule,
  ],
  templateUrl: './contacto.component.html',
  styleUrl: './contacto.component.scss',
})
export class ContactoComponent {
  contactInfo = input<ContactInfo>({
    phone: '323 564 7314',
    email: 'contacto@medicenter.com',
    address: 'Carrera 15 #45-67, Valledupar, Cesar',
    hours: [
      'Lunes - Viernes: 8:00 AM - 6:00 PM',
      'Sábados: 8:00 AM - 2:00 PM',
      'Domingos: Cerrado',
    ],
  });

  mapCoords = input<[number, number]>([10.4772640125054, -73.26069952486223]);
  mapZoom = input<number>(15);
  markerText = input<string>('Consultorio Médico');

  doctors: PresentacionDoctor[] = [
    {
      name: 'DR. JOSÉ ARAUJO',
      title: 'Ginecólogo - Perinatólogo',
      specialties: [
        'Ginecología General',
        'Perinatología',
        'Cirugía Ginecológica',
      ],
      image: '/placeholder.svg?height=120&width=120',
    },
    {
      name: 'DRA. ALEJANDRA URDANETA',
      title: 'Ginecóloga - Especialista en Ecografías',
      specialties: [
        'Ginecología General',
        'Ecografías Especializadas',
        'Uroginecología',
      ],
      image: '/placeholder.svg?height=120&width=120',
    },
  ];

  socialLinks = [
    {
      name: 'WhatsApp',
      icon: 'pi-whatsapp',
      url: `https://wa.me/57${this.contactInfo().phone.replace(/\s/g, '')}`,
      color: 'green',
    },
    { name: 'Instagram', icon: 'pi-instagram', url: '#', color: 'pink' },
  ];

  callPhone() {
    window.open(`tel:${this.contactInfo().phone}`, '_self');
  }
  openRedSocual(red: string) {
    window.open(`${red}`, '_blank');
  }

  openWhatsApp() {
    const phone = this.contactInfo().phone.replace(/\s/g, '');
    const message = encodeURIComponent(
      'Hola, me gustaría agendar una cita médica.'
    );
    window.open(`https://wa.me/57${phone}?text=${message}`, '_blank');
  }

  sendEmail() {
    if (this.contactInfo().email) {
      window.open(`mailto:${this.contactInfo().email}`, '_self');
    }
  }
  latitude = 10.4772640125054;
  longitude = -73.26069952486223;

  mapImageUrl(): string {
    return ubicacion;
  }

  googleMapsDirectionsUrl(): string {
    return `https://www.google.com/maps/dir/?api=1&destination=${this.latitude},${this.longitude}`;
  }
}

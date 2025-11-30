import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ServiciosSection } from '@core/shared/constants';
import { ServiceSection } from '@core/shared/types';

@Component({
  selector: 'app-servicios',
  imports: [CommonModule],
  templateUrl: './servicios.component.html',
  styleUrl: './servicios.component.scss',
})
export class ServiciosComponent {
  activeSection = 'ginecologia';

  serviceSections: ServiceSection[] = ServiciosSection;

  setActiveSection(sectionId: string) {
    this.activeSection = sectionId;
  }

  getActiveSection(): ServiceSection {
    return (
      this.serviceSections.find(
        (section) => section.id === this.activeSection
      ) || this.serviceSections[0]
    );
  }
}

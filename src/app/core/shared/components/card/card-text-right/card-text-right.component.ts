import { CommonModule } from '@angular/common';
import { Component, Inject, input } from '@angular/core';
type receiveItemData = {
  id: number;
  title: string;
  description: string;
  features: string[];
  image: string;
  category: string;
};

@Component({
  selector: 'app-card-text-right',
  imports: [CommonModule],
  templateUrl: './card-text-right.component.html',
  styleUrl: './card-text-right.component.css',
})
export class CardTextRightComponent {
  readonly item = input.required<receiveItemData>();
}

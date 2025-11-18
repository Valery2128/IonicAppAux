import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonSearchbar, IonCard, IonCardHeader, IonCardTitle, IonCardContent
} from '@ionic/angular/standalone';

import { FilterPipe } from '../pipes/filter.pipe';

@Component({
  selector: 'app-first-aid',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,

    // Ionic components used in HTML
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonSearchbar,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,

    // pipes
    FilterPipe
  ],
  templateUrl: './first-aid.page.html',
  styleUrls: ['./first-aid.page.scss']
})
export class FirstAidPage {
  searchText = '';

  items = [
    {
      title: 'Quemaduras',
      description: 'Qué hacer en caso de una quemadura leve o moderada.',
      whatToDo: [
        'Enfriar con agua 10-20 minutos.',
        'Retirar objetos cercanos.',
        'Cubrir con gasa estéril.'
      ],
      whatNotToDo: [
        'NO aplicar hielo directamente.',
        'NO reventar ampollas.',
        'NO usar crema dental.'
      ],
      whenToCall: 'Si cubre >10% del cuerpo o hay shock.',
      videoLink: 'https://www.youtube.com/embed/VIDEOID'
    }
  ];
}

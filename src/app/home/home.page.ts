import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import {
  IonContent, IonHeader, IonToolbar, IonTitle,
  IonButtons, IonMenuButton, IonButton, IonIcon,
  IonSearchbar, IonCard, IonCardHeader, IonCardContent,
  IonCardTitle
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,     

    IonContent, IonHeader, IonToolbar, IonTitle,
    IonButtons, IonMenuButton, IonButton, IonIcon,
    IonSearchbar, IonCard, IonCardHeader, IonCardContent,
    IonCardTitle
  ]
})
export class HomePage {

  searchText = '';

  callEmergency() {
    window.open('tel:123', '_system');
  }

  onSearch() {
    console.log('Buscando:', this.searchText);
  }
}

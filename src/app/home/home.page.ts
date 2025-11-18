import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonIcon, IonSearchbar, IonMenuButton, IonButtons } from '@ionic/angular/standalone';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonButton,
    IonIcon,
    IonSearchbar,
    IonMenuButton,
    IonButtons
  ]
})
export class HomePage {
  searchText = '';

  callEmergency() {
    window.open('tel:123', '_system');
  }

  onSearch() {
    // búsqueda general: redirige a la página que quieras o guarda el texto
    console.log('buscar:', this.searchText);
  }
}

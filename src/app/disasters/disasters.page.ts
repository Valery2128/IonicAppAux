import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService, Guide } from '../services/data';

import {
  IonContent, IonHeader, IonToolbar, IonTitle,
  IonCard, IonCardHeader, IonCardTitle, IonCardContent,
  IonList, IonItem,
  IonButtons, IonMenuButton,
  IonSearchbar
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-disasters',
  templateUrl: './disasters.page.html',
  styleUrls: ['./disasters.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonContent, IonHeader, IonToolbar, IonTitle,
    IonCard, IonCardHeader, IonCardTitle, IonCardContent,
    IonList, IonItem,
    IonButtons,
    IonMenuButton,
    IonSearchbar
  ],
  providers: [DataService]
})
export class DisastersPage implements OnInit {
  cards: Guide[] = [];
  results: Guide[] = [];
  q = '';

  constructor(private ds: DataService) {}

  ngOnInit() {
    this.cards = this.ds.disasterData;
    this.results = [...this.cards];
  }

  filter() {
    const t = this.q.trim().toLowerCase();
    this.results = t
      ? this.cards.filter(c => (c.title + c.description).toLowerCase().includes(t))
      : [...this.cards];
  }
}

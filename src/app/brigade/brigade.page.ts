import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService, Guide } from '../services/data';
import { FormsModule } from '@angular/forms';

import {
  IonContent, IonHeader, IonToolbar, IonTitle,
  IonCard, IonCardHeader, IonCardTitle, IonCardContent,
  IonList, IonItem,
  IonButtons, IonMenuButton
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-brigade',
  templateUrl: './brigade.page.html',
  styleUrls: ['./brigade.page.scss'],
  standalone: true,
  imports: [
    IonContent, IonHeader, IonToolbar, IonTitle,
    IonCard, IonCardHeader, IonCardTitle, IonCardContent,
    IonList, IonItem,
    IonButtons,
    IonMenuButton,
    FormsModule,
    CommonModule
  ],
  providers: [DataService]
})
export class BrigadePage implements OnInit {
  cards: Guide[] = [];
  constructor(private ds: DataService) {}
  ngOnInit() { this.cards = this.ds.brigadeData; }
}

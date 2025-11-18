import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../services/data';
import { Manual } from '../interfaces/manual';

import { 
  IonCard, IonCardHeader, IonCardTitle, IonCardContent,
  IonContent, IonHeader, IonToolbar, IonTitle,
  IonButton, IonMenuButton, IonButtons
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-manuals',
  templateUrl: './manuals.page.html',
  styleUrls: ['./manuals.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonCard, IonCardHeader, IonCardTitle, IonCardContent,
    IonContent, IonHeader, IonToolbar, IonTitle,
    IonButton, IonMenuButton, IonButtons
  ],
  providers: [DataService]
})
export class ManualsPage implements OnInit {

  manualList: { key: string; value: Manual }[] = [];

  constructor(private ds: DataService) {}

  ngOnInit() {
    this.manualList = Object.entries(this.ds.manualsContent).map(([key, value]) => ({
      key,
      value
    }));
  }

  open(key: string) {
    const m = this.ds.manualsContent[key];
    if (!m) return; 

    const w = window.open('', '_blank');
    if (!w) return;

    w.document.write(`<h1>${m.title}</h1>${m.content}`);
    w.document.close();
  }
}

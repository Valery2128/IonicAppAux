import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  IonInput,
  IonButton,
  IonContent,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonMenuButton,
  IonButtons,
  IonItem,
  IonDatetimeButton,
  IonModal,
  IonDatetime
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-trainer',
  standalone: true,
  templateUrl: './trainer.page.html',
  styleUrls: ['./trainer.page.scss'],
  imports: [
    CommonModule,
    FormsModule,

    IonInput,
    IonButton,
    IonContent,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonMenuButton,
    IonButtons,
    IonItem,
    IonDatetimeButton,
    IonModal,
    IonDatetime
  ]
})
export class TrainerPage {
  trainer = '';
  participant = '';
  course = '';
  date = '';

  generate() {
    if (!(this.trainer && this.participant && this.course && this.date)) {
      alert('Completa todos los campos');
      return;
    }

    const html = `
      <div style="padding:20px;font-family:Arial;">
        <h1>Certificado</h1>
        <p>Se certifica que <strong>${this.participant}</strong> completó el curso "${this.course}" impartido por ${this.trainer}.</p>
        <p>Fecha: ${this.date}</p>
      </div>
    `;

    const w = window.open('', '_blank')!;
    w.document.write(html);
    w.document.close();
  }
}

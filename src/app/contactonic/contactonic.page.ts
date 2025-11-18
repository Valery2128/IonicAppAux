import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ContactService } from '../services/contact';
import { IonInput, IonButton, IonList, IonItem, IonContent, IonHeader, IonToolbar, IonTitle, IonMenuButton, IonButtons } from '@ionic/angular/standalone';

@Component({
  selector: 'app-contactonic',
  templateUrl: './contactonic.page.html',
  styleUrls: ['./contactonic.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonInput, IonButton, IonList, IonItem, IonContent, IonHeader, IonToolbar, IonTitle, IonMenuButton, IonButtons],
  providers: [ContactService]
})
export class ContactPage implements OnInit {
  name = '';
  phone = '';
  contacts: any[] = [];

  constructor(private cs: ContactService) {}

  ngOnInit() { this.load(); }

  load() { this.contacts = this.cs.getAll(); }

  save() {
    if (!this.name || !this.phone) { alert('Completa los campos'); return; }
    this.cs.add({ name: this.name, phone: this.phone, isQuarantined: false });
    this.name = ''; this.phone = '';
    this.load();
  }

  remove(i: number) {
    if (confirm('Eliminar contacto?')) { this.cs.remove(i); this.load(); }
  }

  toggle(i: number) { this.cs.toggleQuarantine(i); this.load(); }
}

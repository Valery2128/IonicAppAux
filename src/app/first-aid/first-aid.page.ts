import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonCard, IonCardHeader, IonCardTitle, IonCardContent } from '@ionic/angular/standalone';

interface FirstAidGuide {
  title: string;
  description: string;
  whatToDo: string[];
  whatNotToDo: string[];
  whenToCall: string;
  videoLink: string;
}

@Component({
  selector: 'app-first-aid',
  templateUrl: './first-aid.page.html',
  styleUrls: ['./first-aid.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent
  ]
})
export class FirstAidPage implements OnInit {

  firstAidGuides: FirstAidGuide[] = [];

  constructor() {}

  ngOnInit() {
    this.firstAidGuides = [
      {
        title: 'Quemaduras',
        description: 'Cómo actuar ante una quemadura leve o grave.',
        whatToDo: ['Enfriar con agua', 'Cubrir con gasa estéril'],
        whatNotToDo: ['No aplicar hielo', 'No reventar ampollas'],
        whenToCall: 'Cuando la quemadura cubre zonas amplias o hay signos de shock.',
        videoLink: 'https://www.youtube.com/embed/xyz123'
      },
      {
        title: 'Desmayos',
        description: 'Primeros auxilios ante un desmayo.',
        whatToDo: ['Acostar a la persona', 'Elevar piernas'],
        whatNotToDo: ['No darle líquidos inmediatamente'],
        whenToCall: 'Si no recupera la conciencia en 1 minuto.',
        videoLink: 'https://www.youtube.com/embed/abc987'
      }
    ];
  }

}

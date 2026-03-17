import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
// Importing Ionic components for use in the template
//buttons, content, header, title, toolbar, back button, and regular button
import { IonButtons, IonBackButton, IonContent, IonHeader, IonTitle, IonToolbar, IonButton } from '@ionic/angular/standalone';

@Component({
  selector: 'app-ulster',
  templateUrl: './ulster.page.html',
  styleUrls: ['./ulster.page.scss'],
  standalone: true,
  // The imports array specifies the modules that this component depends on. In this case, it includes various Ionic components and Angular modules that are necessary for the functionality and layout of the UlsterPage component.
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonBackButton, IonButtons, IonButton]
})
export class UlsterPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}

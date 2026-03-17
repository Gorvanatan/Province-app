import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
// Importing Ionic components for use in the template
//buttons, content, header, title, toolbar, and back button
import {IonBackButton, IonButtons, IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';

@Component({
  selector: 'app-connacht',
  templateUrl: './connacht.page.html',
  styleUrls: ['./connacht.page.scss'],
  standalone: true,
  // The imports array specifies the modules that this component depends on. In this case, it includes various Ionic components and Angular modules that are necessary for the functionality and layout of the ConnachtPage component.
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonBackButton, IonButtons]
})
export class ConnachtPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}

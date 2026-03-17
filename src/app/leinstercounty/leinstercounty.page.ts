import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
//more Ionic components for use in the template
//buttons, content, header, title, toolbar, back button
import { IonButtons, IonBackButton, IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';

@Component({
  selector: 'app-leinstercounty',
  templateUrl: './leinstercounty.page.html',
  styleUrls: ['./leinstercounty.page.scss'],
  standalone: true,
  // The imports array specifies the modules that this component depends on. In this case, it includes various Ionic components and Angular modules that are necessary for the functionality and layout of the LeinstercountyPage component.
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonBackButton, IonButtons]
})
export class LeinstercountyPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}

import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';
// The HomePage component is the main entry point of the application, providing users with an overview of the provinces of Ireland and navigation options to explore each province in more detail. The component uses Ionic components for layout and styling, and it includes links to navigate to different pages representing each province. The imports array specifies the necessary modules and components that are used within the HomePage template, ensuring that the application functions correctly and provides a seamless user experience.


@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  // The imports array specifies the modules that this component depends on. In this case, it includes various Ionic components and Angular modules that are necessary for the functionality and layout of the HomePage component.
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, RouterLink],
})
export class HomePage {
  constructor() {}
}

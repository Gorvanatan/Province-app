// The MunsterPage component is an Angular component that represents a page in an Ionic application. It is decorated with the @Component decorator, which provides metadata about the component, such as its selector, template URL, style URLs, and the fact that it is a standalone component. The component imports various Ionic and Angular modules to use in its template and functionality. The ngOnInit method is a lifecycle hook that is called after the component has been initialized, but in this case, it does not contain any logic.
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
// Importing Ionic components for use in the template
//buttons, content, header, title, toolbar, and back button
// The IonBackButton component provides a back button that allows users to navigate back to the previous page in the navigation stack. The IonButtons component is used to group multiple buttons together, and the IonContent, IonHeader, IonTitle, and IonToolbar components are used to structure the layout of the page.
import { IonBackButton, IonButtons, IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';

@Component({
  selector: 'app-munster',
  templateUrl: './munster.page.html',
  styleUrls: ['./munster.page.scss'],
  standalone: true,
  // The imports array specifies the modules that this component depends on. In this case, it includes various Ionic components and Angular modules that are necessary for the functionality and layout of the MunsterPage component.
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonBackButton, IonButtons]
})
// The MunsterPage class implements the OnInit interface, which means it must define the ngOnInit method. This method is called by Angular when the component is initialized, allowing you to perform any necessary setup or initialization logic for the component.
export class MunsterPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}

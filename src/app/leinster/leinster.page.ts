import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
//importing Ionic components for use in the template
//buttons, content, header, title, toolbar, back button, and regular button
import { IonButton, IonBackButton, IonButtons, IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';
import { Router } from '@angular/router';

@Component({
  selector: 'app-leinster',
  templateUrl: './leinster.page.html',
  styleUrls: ['./leinster.page.scss'],
  standalone: true,
  // The imports array specifies the modules that this component depends on. In this case, it includes various Ionic components and Angular modules that are necessary for the functionality and layout of the LeinsterPage component.
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonBackButton, IonButtons, IonButton]
})
export class LeinsterPage implements OnInit {

  constructor(private router: Router) { }

 

  ngOnInit() {
  }
  // The onButtonClick method is an event handler that is triggered when a button is clicked. In this case, it uses the Angular Router to navigate to the '/leinstercounty' route, which likely corresponds to a page that provides more information about the counties in Leinster. This allows users to easily access additional content related to Leinster by clicking the button.
    onButtonClick() {
      this.router.navigate(['/leinstercounty']);
    }
  }



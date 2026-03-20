import { ChangeDetectionStrategy, Component } from '@angular/core';

import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';

import { ExploreContainerComponent } from '../../explore-container/explore-container.component';

@Component({
  selector: 'app-lists',
  templateUrl: 'lists.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    ExploreContainerComponent,
  ],
})
export class ListsComponent {}

import { Component, ViewChild } from '@angular/core';
import { ViewDidEnter } from '@ionic/angular';

import { CasoComponent } from './caso.component';

@Component({
  selector: 'app-pav-online',
  templateUrl: './pav-online.page.html',
  styleUrls: ['./caso-contenido.scss'],
})
export class PavOnlinePage implements ViewDidEnter {
  @ViewChild(CasoComponent) caso: CasoComponent;

  facts = [
    { label: 'Papel', value: 'Desarrollador frontend' },
    { label: 'Fechas', value: 'Mayo 2023 - Agosto 2024' },
    { label: 'Tecnologías', value: 'Angular 16, Ionic 7, Capacitor, React 18, Next.js 14' },
  ];

  ionViewDidEnter() {
    this.caso.enter();
  }
}

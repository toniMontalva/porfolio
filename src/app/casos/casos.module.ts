import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { PAGES } from '../content/site';
import { SharedModule } from '../shared/shared.module';
import { CasoComponent } from './caso.component';
import { PavOnlinePage } from './pav-online.page';
import { PlazzePage } from './plazze.page';

const routes: Routes = [
  {
    path: 'plazze',
    component: PlazzePage,
    title: PAGES.plazze.title,
    data: { description: PAGES.plazze.description },
  },
  {
    path: 'pav-online',
    component: PavOnlinePage,
    title: PAGES.pavOnline.title,
    data: { description: PAGES.pavOnline.description },
  },
];

@NgModule({
  imports: [SharedModule, RouterModule.forChild(routes)],
  declarations: [CasoComponent, PlazzePage, PavOnlinePage],
})
export class CasosModule {}

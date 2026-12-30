import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { PAGES } from '../content/site';
import { HomePage } from './home.page';

const routes: Routes = [
  {
    path: '',
    component: HomePage,
    title: PAGES.home.title,
    data: { description: PAGES.home.description },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class HomePageRoutingModule {}

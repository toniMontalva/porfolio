import { Component, ElementRef } from '@angular/core';
import { MenuController } from '@ionic/angular';

import { PROFILE, SECTIONS } from '../content/site';

@Component({
  selector: 'app-toolbar',
  templateUrl: './toolbar.component.html',
  styleUrls: ['./toolbar.component.scss'],
})
export class ToolbarComponent {
  sections = SECTIONS;
  profile = PROFILE;

  constructor(private menu: MenuController, private host: ElementRef<HTMLElement>) {}

  openMenu() {
    this.menu.open('site-menu');
  }

  skipToContent(event: Event) {
    event.preventDefault();
    this.host.nativeElement.closest('.ion-page')?.querySelector<HTMLElement>('.page-content')?.focus();
  }
}

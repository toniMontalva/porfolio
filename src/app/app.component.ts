import { DOCUMENT } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { NavigationEnd, Router } from '@angular/router';
import { MenuController } from '@ionic/angular';
import { filter } from 'rxjs/operators';

import { PROFILE, SECTIONS, SITE_URL } from './content/site';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
})
export class AppComponent {
  sections = SECTIONS;
  profile = PROFILE;
  menuTarget: string | null = null;

  constructor(
    private router: Router,
    private meta: Meta,
    menu: MenuController,
    @Inject(DOCUMENT) private document: Document
  ) {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => this.updateMetadata());

    window.matchMedia('(min-width: 56rem)').addEventListener('change', () => menu.close());
  }

  /** Ionic leaves focus on the page body when the menu closes. */
  restoreFocus() {
    const page = this.document.querySelector('ion-router-outlet > .ion-page:not(.ion-page-hidden)');
    const target = this.menuTarget
      ? this.document.getElementById(this.menuTarget)
      : page?.querySelector<HTMLElement>('.menu-button');

    this.menuTarget = null;
    target?.focus({ preventScroll: true });
  }

  private updateMetadata() {
    let route = this.router.routerState.snapshot.root;
    while (route.firstChild) {
      route = route.firstChild;
    }

    const url = SITE_URL + (this.router.url.split('#')[0] || '/');
    const description: string = route.data.description;

    this.document.querySelector('link[rel="canonical"]')?.setAttribute('href', url);
    this.meta.updateTag({ property: 'og:url', content: url });

    if (description) {
      this.meta.updateTag({ property: 'og:title', content: route.routeConfig.title as string });
      this.meta.updateTag({ name: 'description', content: description });
      this.meta.updateTag({ property: 'og:description', content: description });
    }
  }
}

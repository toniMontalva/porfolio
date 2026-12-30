import { Component, ElementRef, OnDestroy } from '@angular/core';
import { NavigationEnd, NavigationStart, Router } from '@angular/router';
import { ViewDidEnter, ViewWillLeave } from '@ionic/angular';
import { Subscription } from 'rxjs';

import { PROFILE } from '../content/site';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage implements ViewDidEnter, ViewWillLeave, OnDestroy {
  profile = PROFILE;

  private visible = false;
  private pendingSection: string | null = null;
  private lastFocused: HTMLElement | null = null;
  private trigger = 'imperative';
  private navigation: Subscription;

  // The page scrolls inside ion-content, where the router's own anchor scrolling has no effect.
  constructor(private router: Router, private host: ElementRef<HTMLElement>) {
    this.navigation = this.router.events.subscribe(event => {
      if (event instanceof NavigationStart) {
        this.trigger = event.navigationTrigger;
      } else if (event instanceof NavigationEnd) {
        this.onNavigated(event.urlAfterRedirects);
      }
    });
  }

  ionViewDidEnter() {
    this.visible = true;

    if (this.pendingSection) {
      this.goTo(this.pendingSection, 'auto');
      this.pendingSection = null;
    } else {
      this.lastFocused?.focus({ preventScroll: true });
    }
    this.lastFocused = null;
  }

  ionViewWillLeave() {
    this.visible = false;
    const active = document.activeElement as HTMLElement;
    this.lastFocused = this.host.nativeElement.contains(active) ? active : null;
  }

  ngOnDestroy() {
    this.navigation.unsubscribe();
  }

  private onNavigated(url: string) {
    const [path, section] = url.split('#');
    if (path !== '/' && path !== '') {
      return;
    }

    if (this.visible) {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.goTo(section || 'inicio', reducedMotion ? 'auto' : 'smooth');
    } else if (this.trigger !== 'popstate') {
      // Going back from a case study keeps the previous scroll position instead.
      this.pendingSection = section || null;
    }
  }

  private goTo(id: string, behavior: ScrollBehavior) {
    const section = this.host.nativeElement.querySelector<HTMLElement>(`[id="${CSS.escape(id)}"]`);
    section?.scrollIntoView({ behavior });
    section?.focus({ preventScroll: true });
  }
}

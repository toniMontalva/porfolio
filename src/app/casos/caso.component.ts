import { Component, ElementRef, Input, OnDestroy, ViewChild } from '@angular/core';
import { NavigationStart, Router } from '@angular/router';
import { IonContent } from '@ionic/angular';
import { Subscription } from 'rxjs';

/** Shared frame of the case-study pages: header, key facts and closing links. */
@Component({
  selector: 'app-caso',
  templateUrl: './caso.component.html',
  styleUrls: ['./caso.component.scss'],
})
export class CasoComponent implements OnDestroy {
  @Input() name: string;
  @Input() summary: string;
  @Input() facts: { label: string; value: string }[] = [];
  @Input() next: { name: string; link: string };

  @ViewChild(IonContent) private content: IonContent;
  @ViewChild('heading') private heading: ElementRef<HTMLElement>;

  private keepScroll = false;
  private navigation: Subscription;

  constructor(router: Router) {
    this.navigation = router.events.subscribe(event => {
      if (event instanceof NavigationStart) {
        this.keepScroll = event.navigationTrigger === 'popstate';
      }
    });
  }

  ngOnDestroy() {
    this.navigation.unsubscribe();
  }

  /** Ionic reuses pages, so one opened again from a link would show its old scroll position. */
  enter() {
    if (!this.keepScroll) {
      this.content.scrollToTop(0);
    }
    this.heading.nativeElement.focus({ preventScroll: true });
  }
}

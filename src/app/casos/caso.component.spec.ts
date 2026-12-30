import { TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { IonicModule } from '@ionic/angular';

import { ToolbarComponent } from '../toolbar/toolbar.component';
import { CasoComponent } from './caso.component';
import { PavOnlinePage } from './pav-online.page';
import { PlazzePage } from './plazze.page';

describe('Case studies', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CasoComponent, PavOnlinePage, PlazzePage, ToolbarComponent],
      imports: [IonicModule.forRoot(), RouterTestingModule],
    }).compileComponents();
  });

  [
    { page: PlazzePage, name: 'Plazze', next: '/proyectos/pav-online' },
    { page: PavOnlinePage, name: 'PAV Online', next: '/proyectos/plazze' },
  ].forEach(({ page, name, next }) => {
    it(`should focus the ${name} heading and link to the other case`, async () => {
      const fixture = TestBed.createComponent<PlazzePage | PavOnlinePage>(page);
      const element: HTMLElement = fixture.nativeElement;
      fixture.detectChanges();
      await customElements.whenDefined('ion-content');
      await element.querySelector('ion-content').componentOnReady();

      fixture.componentInstance.ionViewDidEnter();

      expect(document.activeElement).toBe(element.querySelector('h1'));
      expect(element.querySelector('h1').textContent).toBe(name);
      expect(element.querySelector('.next a').getAttribute('href')).toBe(next);
    });
  });
});

import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { ToolbarComponent } from './toolbar.component';

describe('ToolbarComponent', () => {
  let component: ToolbarComponent;
  let fixture: ComponentFixture<ToolbarComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ToolbarComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(ToolbarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should close the mobile menu from every menu link', () => {
    component.desktop = false;
    component.mobile = true;
    fixture.detectChanges();
    const links: HTMLElement[] = Array.from(fixture.nativeElement.querySelectorAll('ion-menu ion-button'));

    expect(links.length).toBe(3);
    expect(links.every((link) => link.closest('ion-menu-toggle') !== null)).toBeTrue();
  });

  it('should name the icon-only links', async () => {
    const links: HTMLIonButtonElement[] = Array.from(fixture.nativeElement.querySelectorAll('ion-button[href^="https"]'));
    await Promise.all(links.map((link) => link.componentOnReady()));

    // Ionic moves aria-label from the host to the link in its shadow root.
    expect(links.map((link) => link.shadowRoot.querySelector('a').getAttribute('aria-label'))).toEqual([
      'GitHub (se abre en una pestaña nueva)',
      'LinkedIn (se abre en una pestaña nueva)',
    ]);
  });
});

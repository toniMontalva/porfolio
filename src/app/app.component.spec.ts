import { CUSTOM_ELEMENTS_SCHEMA, Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { MenuController } from '@ionic/angular';

import { AppComponent } from './app.component';

@Component({ template: '' })
class EmptyPageComponent {}

describe('AppComponent', () => {
  let fixture: ComponentFixture<AppComponent>;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AppComponent, EmptyPageComponent],
      imports: [
        RouterTestingModule.withRoutes([
          { path: 'proyectos/plazze', component: EmptyPageComponent, title: 'Plazze', data: { description: 'Caso' } },
        ]),
      ],
      providers: [{ provide: MenuController, useValue: jasmine.createSpyObj('MenuController', ['close']) }],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    }).compileComponents();

    router = TestBed.inject(Router);
    fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
  });

  it('should list every section and the CV in the menu', () => {
    const items: HTMLElement[] = Array.from(fixture.nativeElement.querySelectorAll('ion-menu nav ion-item'));

    expect(items.map(item => item.textContent.trim())).toEqual([
      'Proyectos', 'Experiencia', 'Skills', 'Formación', 'Contacto', 'Descargar CV (PDF)',
    ]);
    expect(items.every(item => item.closest('ion-menu-toggle') !== null)).toBeTrue();
  });

  it('should update the metadata for each page', async () => {
    const canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.append(canonical);

    await fixture.ngZone.run(() => router.navigateByUrl('/proyectos/plazze'));

    expect(canonical.href).toBe('https://amontalva.netlify.app/proyectos/plazze');
    expect(document.querySelector('meta[name="description"]').getAttribute('content')).toBe('Caso');
    expect(document.querySelector('meta[property="og:title"]').getAttribute('content')).toBe('Plazze');
    canonical.remove();
  });

  it('should return focus to the menu button when the menu closes without a choice', () => {
    const outlet: HTMLElement = fixture.nativeElement.querySelector('ion-router-outlet');
    outlet.innerHTML = `
      <div class="ion-page ion-page-hidden"><button class="menu-button"></button></div>
      <div class="ion-page"><button class="menu-button"></button></div>
    `;

    const [hidden, current] = Array.from(outlet.querySelectorAll('button')).map(button => spyOn(button, 'focus'));

    fixture.componentInstance.restoreFocus();

    expect(current).toHaveBeenCalled();
    expect(hidden).not.toHaveBeenCalled();
  });
});

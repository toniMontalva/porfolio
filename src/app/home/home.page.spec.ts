import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { IonicModule } from '@ionic/angular';

import { ContactoComponent } from '../contacto/contacto.component';
import { SECTIONS } from '../content/site';
import { ExperienciaComponent } from '../experiencia/experiencia.component';
import { FormacionComponent } from '../formacion/formacion.component';
import { ProyectosComponent } from '../proyectos/proyectos.component';
import { SkillsComponent } from '../skills/skills.component';
import { ToolbarComponent } from '../toolbar/toolbar.component';
import { HomePage } from './home.page';

describe('HomePage', () => {
  let fixture: ComponentFixture<HomePage>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [
        HomePage,
        ContactoComponent,
        ExperienciaComponent,
        FormacionComponent,
        ProyectosComponent,
        SkillsComponent,
        ToolbarComponent,
      ],
      imports: [IonicModule.forRoot(), RouterTestingModule.withRoutes([{ path: '', component: HomePage }])],
    }).compileComponents();

    fixture = TestBed.createComponent(HomePage);
    element = fixture.nativeElement;
    fixture.detectChanges();
  });

  it('should have a section for every navigation link, in the same order', () => {
    const ids = Array.from(element.querySelectorAll('section')).map(section => section.id);

    expect(ids).toEqual(['inicio', ...SECTIONS.map(section => section.id)]);
  });

  it('should not skip heading levels', () => {
    const levels = Array.from(element.querySelectorAll('h1, h2, h3, h4, h5, h6')).map(heading => +heading.tagName[1]);

    expect(levels[0]).toBe(1);
    expect(levels.filter(level => level === 1).length).toBe(1);
    levels.slice(1).forEach((level, i) => expect(level - levels[i]).toBeLessThanOrEqual(1));
  });

  it('should load every image from the site itself, with a description', () => {
    const images = Array.from(element.querySelectorAll('img'));

    expect(images.length).toBeGreaterThan(0);
    images.forEach(image => {
      expect(image.getAttribute('src')).toMatch(/^assets\//);
      expect(image.alt).not.toBe('');
    });
  });

  it('should show the town but not the street address', () => {
    expect(element.querySelector('#contacto').textContent).toContain('Alzira, Valencia');
    expect(element.textContent).not.toMatch(/calle|46600/i);
  });

  it('should focus the section that was navigated to', async () => {
    await customElements.whenDefined('ion-content');
    await element.querySelector('ion-content').componentOnReady();
    fixture.componentInstance.ionViewDidEnter();

    await fixture.ngZone.run(() => TestBed.inject(Router).navigateByUrl('/#skills'));

    expect(document.activeElement.id).toBe('skills');
  });
});

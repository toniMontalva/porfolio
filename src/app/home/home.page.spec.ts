import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { BackgroundComponent } from '../background/background.component';
import { FormacionComponent } from '../formacion/formacion.component';
import { ProyectosComponent } from '../proyectos/proyectos.component';
import { SkillsComponent } from '../skills/skills.component';
import { ToolbarComponent } from '../toolbar/toolbar.component';
import { HomePage } from './home.page';

describe('HomePage', () => {
  let component: HomePage;
  let fixture: ComponentFixture<HomePage>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [
        HomePage,
        BackgroundComponent,
        FormacionComponent,
        ProyectosComponent,
        SkillsComponent,
        ToolbarComponent,
      ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(HomePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should pause and resume the background from the toolbar', () => {
    const toggle: HTMLElement = fixture.nativeElement.querySelector('.animation-toggle');
    const circles: HTMLElement = fixture.nativeElement.querySelector('.circles');

    expect(circles).not.toHaveClass('paused');
    expect(toggle.textContent).toContain('Pausar');

    toggle.click();
    fixture.detectChanges();
    expect(circles).toHaveClass('paused');
    expect(toggle.textContent).toContain('Reanudar');

    toggle.click();
    fixture.detectChanges();
    expect(circles).not.toHaveClass('paused');
  });

  it('should give every image an alt attribute', () => {
    const images: HTMLElement[] = Array.from(fixture.nativeElement.querySelectorAll('ion-img'));

    expect(images.length).toBeGreaterThan(0);
    expect(images.filter((image) => !image.hasAttribute('alt'))).toEqual([]);
  });

  it('should point "Sobre mi" at an existing section', () => {
    const links: HTMLElement[] = Array.from(fixture.nativeElement.querySelectorAll('ion-toolbar ion-button'));
    const about = links.find((link) => link.textContent.trim() === 'Sobre mi');

    expect(about.getAttribute('href')).toBe('#Sobre_Mi');
    expect(fixture.nativeElement.querySelector('#Sobre_Mi')).not.toBeNull();
  });
});

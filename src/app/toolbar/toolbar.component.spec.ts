import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { IonicModule, MenuController } from '@ionic/angular';

import { ToolbarComponent } from './toolbar.component';

describe('ToolbarComponent', () => {
  let fixture: ComponentFixture<ToolbarComponent>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ToolbarComponent],
      imports: [IonicModule.forRoot(), RouterTestingModule],
    }).compileComponents();

    fixture = TestBed.createComponent(ToolbarComponent);
    element = fixture.nativeElement;
    fixture.detectChanges();
  });

  it('should link to every section', () => {
    const links = Array.from(element.querySelectorAll('.links a')).map(link => link.getAttribute('href'));

    expect(links).toEqual(['/#proyectos', '/#experiencia', '/#skills', '/#formacion', '/#contacto']);
  });

  it('should open the menu from the menu button', () => {
    const open = spyOn(TestBed.inject(MenuController), 'open');

    element.querySelector<HTMLButtonElement>('.menu-button').click();

    expect(open).toHaveBeenCalledWith('site-menu');
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';

import { ProyectosComponent } from './proyectos.component';

describe('ProyectosComponent', () => {
  let fixture: ComponentFixture<ProyectosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProyectosComponent],
      imports: [RouterTestingModule],
    }).compileComponents();

    fixture = TestBed.createComponent(ProyectosComponent);
    fixture.detectChanges();
  });

  it('should link to both case studies', () => {
    const links: HTMLElement[] = Array.from(fixture.nativeElement.querySelectorAll('a'));

    expect(links.map(link => link.getAttribute('href'))).toEqual(['/proyectos/plazze', '/proyectos/pav-online']);
  });
});

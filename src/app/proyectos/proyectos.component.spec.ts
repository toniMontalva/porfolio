import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { ProyectosComponent } from './proyectos.component';

describe('ProyectosComponent', () => {
  let component: ProyectosComponent;
  let fixture: ComponentFixture<ProyectosComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ProyectosComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(ProyectosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should list the experience in reverse chronological order', () => {
    const jobs = Array.from<HTMLElement>(
      fixture.nativeElement.querySelectorAll('.left-side-exp + p')
    ).map(job => job.textContent.trim());

    expect(jobs).toEqual([
      'Izertis Agosto 2024 - Actualidad',
      'PAV Online Mayo 2023 - Agosto 2024',
      'Freelance Agosto 2022 - Septiembre 2023',
      'Fem Esport (Alzira) Junio 2020 - Agosto 2020'
    ]);
  });
});

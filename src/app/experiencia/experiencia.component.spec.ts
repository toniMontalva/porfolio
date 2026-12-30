import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';

import { ExperienciaComponent } from './experiencia.component';

describe('ExperienciaComponent', () => {
  let fixture: ComponentFixture<ExperienciaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ExperienciaComponent],
      imports: [RouterTestingModule],
    }).compileComponents();

    fixture = TestBed.createComponent(ExperienciaComponent);
    fixture.detectChanges();
  });

  it('should list the jobs from the CV, most recent first', () => {
    const jobs: HTMLElement[] = Array.from(fixture.nativeElement.querySelectorAll('.where'));

    expect(jobs.map(job => `${job.querySelector('h3').textContent}, ${job.querySelector('.muted').textContent}`)).toEqual([
      'Izertis, Agosto 2024 - Actualidad',
      'PAV Online, Mayo 2023 - Agosto 2024',
      'Freelance (Plazze), Agosto 2022 - Septiembre 2023',
      'Fem Esport (Alzira), Junio 2020 - Agosto 2020',
    ]);
  });
});

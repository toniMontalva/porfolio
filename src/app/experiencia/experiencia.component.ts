import { Component } from '@angular/core';

import { JOBS } from '../content/experience';

@Component({
  selector: 'app-experiencia',
  templateUrl: './experiencia.component.html',
  styleUrls: ['./experiencia.component.scss'],
})
export class ExperienciaComponent {
  jobs = JOBS;
}

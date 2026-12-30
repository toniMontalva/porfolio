import { Component } from '@angular/core';

@Component({
  selector: 'app-formacion',
  templateUrl: './formacion.component.html',
  styleUrls: ['./formacion.component.scss'],
})
export class FormacionComponent {
  courses = [
    {
      name: 'Arquitectura de Software Moderna: DDD, Eventos, Microservicios',
      teacher: 'Daniel Blanco',
      detail: 'Mayo de 2025, 4,5 horas',
      certificate: 'https://www.udemy.com/certificate/UC-099c26ce-937e-40c9-ae65-b72544ea3574/',
    },
    {
      name: 'Convolutional Neural Networks with Tensorflow in Python',
      teacher: '365 Careers',
      detail: 'Mayo de 2025, 4,5 horas',
      certificate: 'https://www.udemy.com/certificate/UC-7b333987-07ce-4b00-9523-43c7cfb7a3bb/',
    },
    {
      name: 'Ionic – Build iOS, Android & Web Apps with Ionic & Angular',
      teacher: 'Maximilian Schwarzmüller',
      detail: 'Junio de 2022, 20,5 horas',
      certificate: 'assets/UC-1bbd6405-d902-438d-806b-0e0d742c30bc.pdf',
    },
  ];
}

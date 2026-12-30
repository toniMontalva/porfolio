import { Component, ViewChild } from '@angular/core';
import { ViewDidEnter } from '@ionic/angular';

import { CasoComponent } from './caso.component';

@Component({
  selector: 'app-plazze',
  templateUrl: './plazze.page.html',
  styleUrls: ['./caso-contenido.scss'],
})
export class PlazzePage implements ViewDidEnter {
  @ViewChild(CasoComponent) caso: CasoComponent;

  facts = [
    { label: 'Papel', value: 'Desarrollador frontend freelance' },
    { label: 'Fechas', value: 'Agosto 2022 - Septiembre 2023' },
    { label: 'Tecnologías', value: 'Angular 14, Ionic 6, Capacitor, RxJS, Firebase' },
  ];

  compare = [
    {
      file: 'busqueda',
      alt: 'Búsqueda «pollo» con 326 resultados, cada uno con precio y precio por kilo',
      caption: 'Búsqueda con filtro por categoría',
    },
    {
      file: 'ordenar',
      alt: 'Menú «Ordenar por» con las opciones valoración y precio',
      caption: 'Orden por valoración o precio',
    },
    {
      file: 'comparador',
      alt: 'Refrescos de cola de 330 y 500 ml ordenados por precio, de 0,34 a 2,04 euros en la primera fila',
      caption: 'Cola clásica, ordenada por precio',
    },
  ];

  order = [
    {
      file: 'carrito',
      alt: 'Carrito con refrescos y fruta, botones para cambiar unidades y un total de 27,84 euros',
      caption: 'Carrito con total',
    },
    {
      file: 'horarios',
      alt: 'Calendario de agosto de 2023 y franjas de entrega de dos horas con su precio',
      caption: 'Franjas de entrega',
    },
  ];

  ionViewDidEnter() {
    this.caso.enter();
  }
}

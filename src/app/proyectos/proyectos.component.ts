import { Component } from '@angular/core';

@Component({
  selector: 'app-proyectos',
  templateUrl: './proyectos.component.html',
  styleUrls: ['./proyectos.component.scss'],
})
export class ProyectosComponent {
  screens = [
    {
      file: 'comparador',
      alt: 'Plazze: refrescos de cola de distintas marcas y supermercados ordenados por precio, con precio por litro',
    },
    { file: 'busqueda', alt: 'Plazze: 326 resultados para la búsqueda «pollo», con precio por kilo' },
    { file: 'carrito', alt: 'Plazze: carrito con unidades por producto y un total de 27,84 euros' },
  ];
}

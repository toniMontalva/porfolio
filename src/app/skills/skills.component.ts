/* eslint-disable max-len */
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-skills',
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.scss'],
})
export class SkillsComponent implements OnInit {
  visibleAngular = false;
  visibleIonic = false;
  visibleDotNet = false;
  visibleCSS = false;
  visibleHTML = false;

  skills = [
    {
      id: 0,
      name: 'Angular',
      keyname: 'angular',
      logo: 'assets/logos/angular.svg',
      expertise: '100%',
      description: 'Angular (16+), RxJS, Signals, standalone components, service workers e i18n. Desarrollo de componentes, servicios, rutas y guards, y llamadas a API externas. NX Monorepos y librerías con arquitectura hexagonal. Google Maps, Geolocation con Google API. Autenticación de usuarios con JWT, OIDC / OAuth y Firebase. Seguridad: input sanitization, XSS.'
    },
    {
      id: 1,
      name: 'Ionic y Capacitor',
      keyname: 'ionic',
      logo: 'https://ionicframework.com/img/meta/logo.png',
      expertise: '100%',
      description: 'Maquetación web y mobile responsive, despliegue de apps en stores. Uso de plugins de Capacitor (Guardado de información / tokens en memoria interna). Creación de plugins nativos Capacitor (Swift y Java).'
    },
    {
      id: 5,
      name: 'React y Next.js',
      keyname: 'react',
      logo: 'assets/logos/react.svg',
      expertise: '',
      description: 'React 18 y Next.js 14. Web de franquicia de pizzerías con React y Next.js con SSR.'
    },
    {
      id: 2,
      name: 'dotNET - C#',
      keyname: 'dotnet',
      logo: 'assets/logos/dotnet.svg',
      expertise: '70%',
      description: 'Formación académica (DAM): WinForms, Entity Framework.'
    },
    {
      id: 3,
      name: 'CSS, SASS, Bootstrap',
      keyname: 'css',
      logo: 'assets/logos/css3.svg',
      expertise: '90%',
      description: 'Diseño responsive con @media queries, flexbox. Animaciones con @keyframes. Variables globales SASS para fácil personalización de componentes.'
    },
    {
      id: 4,
      name: 'HTML',
      keyname: 'html',
      logo: 'https://www.w3.org/html/logo/downloads/HTML5_Badge_512.png',
      expertise: '90%',
      description: 'Maquetación web.'
    },
  ];
  constructor() { }

  ngOnInit() {}

  openInfo(skill) {
    switch(skill.id) {
      case 0:
        this.visibleAngular = true;
        break;
      case 1:
        this.visibleIonic = true;
        break;
      case 2:
        this.visibleDotNet = true;
        break;
      case 3:
        this.visibleCSS = true;
        break;
      case 4:
        this.visibleHTML = true;
        break;
    }
  }

}

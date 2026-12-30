import { Component } from '@angular/core';

import { PROFILE } from '../content/site';

@Component({
  selector: 'app-contacto',
  templateUrl: './contacto.component.html',
  styleUrls: ['./contacto.component.scss'],
})
export class ContactoComponent {
  profile = PROFILE;
}

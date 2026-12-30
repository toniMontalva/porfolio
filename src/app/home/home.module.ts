import { NgModule } from '@angular/core';

import { ContactoComponent } from '../contacto/contacto.component';
import { ExperienciaComponent } from '../experiencia/experiencia.component';
import { FormacionComponent } from '../formacion/formacion.component';
import { ProyectosComponent } from '../proyectos/proyectos.component';
import { SharedModule } from '../shared/shared.module';
import { SkillsComponent } from '../skills/skills.component';
import { HomePageRoutingModule } from './home-routing.module';
import { HomePage } from './home.page';

@NgModule({
  imports: [SharedModule, HomePageRoutingModule],
  declarations: [
    HomePage,
    ProyectosComponent,
    ExperienciaComponent,
    SkillsComponent,
    FormacionComponent,
    ContactoComponent
  ],
})
export class HomePageModule {}

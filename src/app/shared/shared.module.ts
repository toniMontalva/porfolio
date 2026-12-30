import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { IonicModule } from '@ionic/angular';

import { ToolbarComponent } from '../toolbar/toolbar.component';

@NgModule({
  imports: [CommonModule, IonicModule, RouterModule],
  declarations: [ToolbarComponent],
  exports: [CommonModule, IonicModule, RouterModule, ToolbarComponent],
})
export class SharedModule {}

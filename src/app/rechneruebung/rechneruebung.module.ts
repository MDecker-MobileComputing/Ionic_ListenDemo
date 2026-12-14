import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular/lazy';

import { RechneruebungPageRoutingModule } from './rechneruebung-routing.module';

import { RechneruebungPage } from './rechneruebung.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RechneruebungPageRoutingModule
  ],
  declarations: [RechneruebungPage]
})
export class RechneruebungPageModule {}

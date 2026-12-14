import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { RechneruebungPage } from './rechneruebung.page';

const routes: Routes = [
  {
    path: '',
    component: RechneruebungPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class RechneruebungPageRoutingModule {}

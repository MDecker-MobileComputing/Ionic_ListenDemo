import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-rechneruebung',
  templateUrl: './rechneruebung.page.html',
  styleUrls: ['./rechneruebung.page.scss'],
  standalone: false,
})
export class RechneruebungPage {

  private readonly LAENDER_UND_NACHBARLAENDER = [
    {
      land: "Portugal",
      nachbarn: [ "Spanien" ]
    },
    {
      land: "Niederlande",
      nachbarn: [ "Belgien", "Deutschland" ]
    },
    {
      land: "Finnland",
      nachbarn: [ "Norwegen", "Russland", "Schweden" ]
    }
  ];

}

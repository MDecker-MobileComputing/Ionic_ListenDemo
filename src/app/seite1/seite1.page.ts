import { Component } from '@angular/core';

@Component({
  selector: 'app-seite1',
  templateUrl: './seite1.page.html',
  styleUrls: ['./seite1.page.scss'],
  standalone: false,
})
export class Seite1Page {


  /**
   * Array mit elementen Werten (d.h. keine Objekte mit Unterkomponenten),
   * die in `<ion-list>` dargestellt werden sollen.
   */
  public readonly LAENDER_ARRAY = [ "Deutschland", "Frankreich", "Schweiz", "Spanien" ];

}

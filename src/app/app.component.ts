import { Component } from '@angular/core';
@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {

  protected readonly appPages = [

    { title: 'Länder'                , url: 'seite1'       , icon: 'list'  },
    { title: 'Länder und Hauptstädte', url: 'seite2'       , icon: 'list'  },
    { title: 'Länder größte Städte'  , url: 'seite3'       , icon: 'list'  },
    { title: 'Länder und Wiki-Seite' , url: 'seite4'       , icon: 'list'  },
    { title: 'Rechnerübungen'        , url: 'rechneruebung', icon: 'globe' },

  ];

}

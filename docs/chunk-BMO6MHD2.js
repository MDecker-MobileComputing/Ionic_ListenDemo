import {
  CommonModule,
  Component,
  FormsModule,
  IonButtons,
  IonContent,
  IonHeader,
  IonItem,
  IonLabel,
  IonList,
  IonMenuButton,
  IonTitle,
  IonToolbar,
  IonicModule,
  NgForOf,
  NgModule,
  RouterModule,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵproperty,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-7HNKEDRF.js";
import "./chunk-MMCPGS75.js";
import "./chunk-ZS6M2BLQ.js";
import "./chunk-ERG3HCYP.js";
import "./chunk-3QZUA3RY.js";
import "./chunk-HF6JBKCR.js";
import "./chunk-YSVYYULG.js";
import "./chunk-ZX5XFK7V.js";
import "./chunk-XZ42QGQA.js";
import "./chunk-PHQPVYV3.js";
import "./chunk-BKXYNPEL.js";
import "./chunk-TRKVHJEJ.js";
import "./chunk-4I5SGUR3.js";
import "./chunk-QQ5SYBVS.js";
import "./chunk-UMBN2T35.js";
import "./chunk-QHYK3LJO.js";
import "./chunk-G5UKHE6E.js";
import "./chunk-K5L3JRMJ.js";
import "./chunk-NZ66OLFN.js";
import "./chunk-PDSZTXAR.js";
import "./chunk-O3BR3EMV.js";
import "./chunk-PAXKX5KU.js";

// src/app/seite3/seite3.page.ts
function Seite3Page_ion_item_8_h3_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h3");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const stadt_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(stadt_r1);
  }
}
function Seite3Page_ion_item_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ion-item")(1, "ion-label")(2, "h1");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, Seite3Page_ion_item_8_h3_4_Template, 2, 1, "h3", 2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const zeile_r2 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(zeile_r2.land);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", zeile_r2.staedte);
  }
}
var _Seite3Page = class _Seite3Page {
  constructor() {
    this.LAENDER_UND_GROESSTE_STAEDTE_ARRAY = [
      {
        land: "Deutschland",
        staedte: ["Berlin", "Hamburg", "M\xFCnchen"]
      },
      {
        land: "Frankreich",
        staedte: ["Paris", "Marseille", "Lyon"]
      },
      {
        land: "Schweiz",
        staedte: ["Z\xFCrich", "Genf", "Basel"]
      },
      {
        land: "Spanien",
        staedte: ["Madrid", "Barcelona", "Valencia"]
      }
    ];
  }
};
_Seite3Page.\u0275fac = function Seite3Page_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _Seite3Page)();
};
_Seite3Page.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Seite3Page, selectors: [["app-seite3"]], standalone: false, decls: 9, vars: 2, consts: [[3, "translucent"], ["slot", "start"], [4, "ngFor", "ngForOf"]], template: function Seite3Page_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ion-header", 0)(1, "ion-toolbar")(2, "ion-buttons", 1);
    \u0275\u0275element(3, "ion-menu-button");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "ion-title");
    \u0275\u0275text(5, "L\xE4nder und drei gr\xF6\xDFte St\xE4dte");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(6, "ion-content")(7, "ion-list");
    \u0275\u0275template(8, Seite3Page_ion_item_8_Template, 5, 2, "ion-item", 2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275property("translucent", true);
    \u0275\u0275advance(8);
    \u0275\u0275property("ngForOf", ctx.LAENDER_UND_GROESSTE_STAEDTE_ARRAY);
  }
}, dependencies: [NgForOf, IonButtons, IonContent, IonHeader, IonItem, IonLabel, IonList, IonMenuButton, IonTitle, IonToolbar], styles: ["\n/*# sourceMappingURL=seite3.page.css.map */"] });
var Seite3Page = _Seite3Page;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Seite3Page, [{
    type: Component,
    args: [{ selector: "app-seite3", standalone: false, template: '<ion-header [translucent]="true">\r\n  <ion-toolbar>\r\n    <ion-buttons slot="start">\r\n      <ion-menu-button></ion-menu-button>\r\n    </ion-buttons>\r\n    <ion-title>L\xE4nder und drei gr\xF6\xDFte St\xE4dte</ion-title>\r\n  </ion-toolbar>\r\n</ion-header>\r\n\r\n<ion-content>\r\n\r\n  <ion-list>\r\n\r\n    <ion-item *ngFor="let zeile of LAENDER_UND_GROESSTE_STAEDTE_ARRAY">\r\n      <ion-label>\r\n\r\n        <h1>{{zeile.land}}</h1>\r\n\r\n        <h3 *ngFor="let stadt of zeile.staedte">{{stadt}}</h3>\r\n\r\n      </ion-label>\r\n    </ion-item>\r\n\r\n  </ion-list>\r\n\r\n</ion-content>', styles: ["/* src/app/seite3/seite3.page.scss */\n/*# sourceMappingURL=seite3.page.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Seite3Page, { className: "Seite3Page", filePath: "src/app/seite3/seite3.page.ts", lineNumber: 9 });
})();

// src/app/seite3/seite3-routing.module.ts
var routes = [
  {
    path: "",
    component: Seite3Page
  }
];
var _Seite3PageRoutingModule = class _Seite3PageRoutingModule {
};
_Seite3PageRoutingModule.\u0275fac = function Seite3PageRoutingModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _Seite3PageRoutingModule)();
};
_Seite3PageRoutingModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _Seite3PageRoutingModule });
_Seite3PageRoutingModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
var Seite3PageRoutingModule = _Seite3PageRoutingModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Seite3PageRoutingModule, [{
    type: NgModule,
    args: [{
      imports: [RouterModule.forChild(routes)],
      exports: [RouterModule]
    }]
  }], null, null);
})();

// src/app/seite3/seite3.module.ts
var _Seite3PageModule = class _Seite3PageModule {
};
_Seite3PageModule.\u0275fac = function Seite3PageModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _Seite3PageModule)();
};
_Seite3PageModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _Seite3PageModule });
_Seite3PageModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
  CommonModule,
  FormsModule,
  IonicModule,
  Seite3PageRoutingModule
] });
var Seite3PageModule = _Seite3PageModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Seite3PageModule, [{
    type: NgModule,
    args: [{
      imports: [
        CommonModule,
        FormsModule,
        IonicModule,
        Seite3PageRoutingModule
      ],
      declarations: [Seite3Page]
    }]
  }], null, null);
})();
export {
  Seite3PageModule
};
//# debugId=614e015e-0319-5fd4-83fb-32e1c23db52b
//# sourceMappingURL=chunk-BMO6MHD2.js.map

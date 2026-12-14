import {
  CommonModule,
  Component,
  FormsModule,
  IonContent,
  IonHeader,
  IonItem,
  IonLabel,
  IonList,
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
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵproperty,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-HY25CVM3.js";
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

// src/app/rechneruebung/rechneruebung.page.ts
function RechneruebungPage_ion_item_6_h3_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h3");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const nachbarland_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", nachbarland_r1, " ");
  }
}
function RechneruebungPage_ion_item_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ion-item")(1, "ion-label")(2, "h1");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, RechneruebungPage_ion_item_6_h3_4_Template, 2, 1, "h3", 2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const land_r2 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(land_r2.land);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", land_r2.nachbarn);
  }
}
var _RechneruebungPage = class _RechneruebungPage {
  constructor() {
    this.LAENDER_UND_NACHBARLAENDER = [
      {
        land: "Portugal",
        nachbarn: ["Spanien"]
      },
      {
        land: "Niederlande",
        nachbarn: ["Belgien", "Deutschland"]
      },
      {
        land: "Finnland",
        nachbarn: ["Norwegen", "Russland", "Schweden"]
      }
    ];
  }
};
_RechneruebungPage.\u0275fac = function RechneruebungPage_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _RechneruebungPage)();
};
_RechneruebungPage.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RechneruebungPage, selectors: [["app-rechneruebung"]], standalone: false, decls: 7, vars: 3, consts: [[3, "translucent"], [3, "fullscreen"], [4, "ngFor", "ngForOf"]], template: function RechneruebungPage_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ion-header", 0)(1, "ion-toolbar")(2, "ion-title");
    \u0275\u0275text(3, "Rechner\xFCbung");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(4, "ion-content", 1)(5, "ion-list");
    \u0275\u0275template(6, RechneruebungPage_ion_item_6_Template, 5, 2, "ion-item", 2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275property("translucent", true);
    \u0275\u0275advance(4);
    \u0275\u0275property("fullscreen", true);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx.LAENDER_UND_NACHBARLAENDER);
  }
}, dependencies: [NgForOf, IonContent, IonHeader, IonItem, IonLabel, IonList, IonTitle, IonToolbar], styles: ["\n/*# sourceMappingURL=rechneruebung.page.css.map */"] });
var RechneruebungPage = _RechneruebungPage;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RechneruebungPage, [{
    type: Component,
    args: [{ selector: "app-rechneruebung", standalone: false, template: '<ion-header [translucent]="true">\r\n  <ion-toolbar>\r\n    <ion-title>Rechner\xFCbung</ion-title>\r\n  </ion-toolbar>\r\n</ion-header>\r\n\r\n<ion-content [fullscreen]="true">\r\n\r\n  <ion-list>\r\n    <ion-item *ngFor="let land of LAENDER_UND_NACHBARLAENDER">\r\n      <ion-label>\r\n        <h1>{{land.land}}</h1>\r\n        <h3 *ngFor="let nachbarland of land.nachbarn">\r\n            {{nachbarland}}\r\n        </h3>\r\n      </ion-label>\r\n    </ion-item>\r\n  </ion-list>\r\n\r\n</ion-content>\r\n', styles: ["/* src/app/rechneruebung/rechneruebung.page.scss */\n/*# sourceMappingURL=rechneruebung.page.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RechneruebungPage, { className: "RechneruebungPage", filePath: "src/app/rechneruebung/rechneruebung.page.ts", lineNumber: 9 });
})();

// src/app/rechneruebung/rechneruebung-routing.module.ts
var routes = [
  {
    path: "",
    component: RechneruebungPage
  }
];
var _RechneruebungPageRoutingModule = class _RechneruebungPageRoutingModule {
};
_RechneruebungPageRoutingModule.\u0275fac = function RechneruebungPageRoutingModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _RechneruebungPageRoutingModule)();
};
_RechneruebungPageRoutingModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _RechneruebungPageRoutingModule });
_RechneruebungPageRoutingModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
var RechneruebungPageRoutingModule = _RechneruebungPageRoutingModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RechneruebungPageRoutingModule, [{
    type: NgModule,
    args: [{
      imports: [RouterModule.forChild(routes)],
      exports: [RouterModule]
    }]
  }], null, null);
})();

// src/app/rechneruebung/rechneruebung.module.ts
var _RechneruebungPageModule = class _RechneruebungPageModule {
};
_RechneruebungPageModule.\u0275fac = function RechneruebungPageModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _RechneruebungPageModule)();
};
_RechneruebungPageModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _RechneruebungPageModule });
_RechneruebungPageModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
  CommonModule,
  FormsModule,
  IonicModule,
  RechneruebungPageRoutingModule
] });
var RechneruebungPageModule = _RechneruebungPageModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RechneruebungPageModule, [{
    type: NgModule,
    args: [{
      imports: [
        CommonModule,
        FormsModule,
        IonicModule,
        RechneruebungPageRoutingModule
      ],
      declarations: [RechneruebungPage]
    }]
  }], null, null);
})();
export {
  RechneruebungPageModule
};
//# debugId=7b88ab95-6dd6-5a0b-9022-9fb5f26e68cc
//# sourceMappingURL=chunk-POY3YOM3.js.map

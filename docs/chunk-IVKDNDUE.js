import {
  CommonModule,
  Component,
  FormsModule,
  IonButtons,
  IonContent,
  IonHeader,
  IonItem,
  IonItemOption,
  IonItemOptions,
  IonItemSliding,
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
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate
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

// src/app/seite4/seite4.page.ts
function Seite4Page_ion_item_sliding_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "ion-item-sliding", null, 0)(2, "ion-item")(3, "ion-label")(4, "h1");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(6, "ion-item-options", 5)(7, "ion-item-option", 6);
    \u0275\u0275listener("click", function Seite4Page_ion_item_sliding_10_Template_ion_item_option_click_7_listener() {
      const zeile_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const slidingItem_r3 = \u0275\u0275reference(1);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onWikiSeiteOeffnen(zeile_r2.url_de, slidingItem_r3));
    });
    \u0275\u0275text(8, "Wiki-Seite (de) \xF6ffnen");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "ion-item-option", 7);
    \u0275\u0275listener("click", function Seite4Page_ion_item_sliding_10_Template_ion_item_option_click_9_listener() {
      const zeile_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const slidingItem_r3 = \u0275\u0275reference(1);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onWikiSeiteOeffnen(zeile_r2.url_en, slidingItem_r3));
    });
    \u0275\u0275text(10, "Wiki-Seite (en) \xF6ffnen");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const zeile_r2 = ctx.$implicit;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(zeile_r2.land);
  }
}
var _Seite4Page = class _Seite4Page {
  constructor() {
    this.LAENDER_UND_WIKIURL_ARRAY = [
      {
        land: "Deutschland",
        url_de: "https://de.wikipedia.org/wiki/Deutschland",
        url_en: "https://en.wikipedia.org/wiki/Germany"
      },
      {
        land: "Frankreich",
        url_de: "https://de.wikipedia.org/wiki/Frankreich",
        url_en: "https://en.wikipedia.org/wiki/France"
      },
      {
        land: "Schweiz",
        url_de: "https://de.wikipedia.org/wiki/Schweiz",
        url_en: "https://en.wikipedia.org/wiki/Switzerland"
      },
      {
        land: "Spanien",
        url_de: "https://de.wikipedia.org/wiki/Spanien",
        url_en: "https://en.wikipedia.org/wiki/Spain"
      }
    ];
  }
  /**
   * Event-Handler für Buttons zum Öffnen einer URL in *Sliding Item*.
   *
   * @param url  URL der zu öffnenden Wikipedia-Seite.
   *
   * @param slider  Slider-Element, das zu schliessen ist.
   */
  onWikiSeiteOeffnen(url, slider) {
    window.open(url, "_system", "location=yes");
    slider.close();
  }
};
_Seite4Page.\u0275fac = function Seite4Page_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _Seite4Page)();
};
_Seite4Page.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Seite4Page, selectors: [["app-seite4"]], standalone: false, decls: 11, vars: 2, consts: [["slidingItem", ""], [3, "translucent"], ["slot", "start"], [1, "ion-padding"], [4, "ngFor", "ngForOf"], ["side", "end"], ["color", "primary", 3, "click"], ["color", "secondary", 3, "click"]], template: function Seite4Page_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ion-header", 1)(1, "ion-toolbar")(2, "ion-buttons", 2);
    \u0275\u0275element(3, "ion-menu-button");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "ion-title");
    \u0275\u0275text(5, "L\xE4nder Absprung zu Wiki-Seite");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(6, "ion-content", 3)(7, "p");
    \u0275\u0275text(8, "Ziehen Sie einen Eintrag nach links, um weitere Optionen zu sehen.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "ion-list");
    \u0275\u0275template(10, Seite4Page_ion_item_sliding_10_Template, 11, 1, "ion-item-sliding", 4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275property("translucent", true);
    \u0275\u0275advance(10);
    \u0275\u0275property("ngForOf", ctx.LAENDER_UND_WIKIURL_ARRAY);
  }
}, dependencies: [NgForOf, IonButtons, IonContent, IonHeader, IonItem, IonItemOption, IonItemOptions, IonItemSliding, IonLabel, IonList, IonMenuButton, IonTitle, IonToolbar], styles: ["\n/*# sourceMappingURL=seite4.page.css.map */"] });
var Seite4Page = _Seite4Page;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Seite4Page, [{
    type: Component,
    args: [{ selector: "app-seite4", standalone: false, template: '<ion-header [translucent]="true">\r\n  <ion-toolbar>\r\n    <ion-buttons slot="start">\r\n      <ion-menu-button></ion-menu-button>\r\n    </ion-buttons>\r\n    <ion-title>L\xE4nder Absprung zu Wiki-Seite</ion-title>\r\n  </ion-toolbar>\r\n</ion-header>\r\n\r\n<ion-content class="ion-padding">\r\n\r\n  <p>Ziehen Sie einen Eintrag nach links, um weitere Optionen zu sehen.</p>\r\n\r\n  <ion-list>\r\n\r\n    <ion-item-sliding *ngFor="let zeile of LAENDER_UND_WIKIURL_ARRAY" #slidingItem>\r\n\r\n      <ion-item>\r\n        <ion-label>\r\n          <h1>{{zeile.land}}</h1>\r\n        </ion-label>\r\n      </ion-item>\r\n\r\n      <ion-item-options side="end">\r\n        <ion-item-option color="primary"   (click)="onWikiSeiteOeffnen(zeile.url_de, slidingItem)">Wiki-Seite (de) \xF6ffnen</ion-item-option>\r\n        <ion-item-option color="secondary" (click)="onWikiSeiteOeffnen(zeile.url_en, slidingItem)">Wiki-Seite (en) \xF6ffnen</ion-item-option>\r\n      </ion-item-options>\r\n\r\n    </ion-item-sliding>\r\n\r\n  </ion-list>\r\n\r\n</ion-content>', styles: ["/* src/app/seite4/seite4.page.scss */\n/*# sourceMappingURL=seite4.page.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Seite4Page, { className: "Seite4Page", filePath: "src/app/seite4/seite4.page.ts", lineNumber: 10 });
})();

// src/app/seite4/seite4-routing.module.ts
var routes = [
  {
    path: "",
    component: Seite4Page
  }
];
var _Seite4PageRoutingModule = class _Seite4PageRoutingModule {
};
_Seite4PageRoutingModule.\u0275fac = function Seite4PageRoutingModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _Seite4PageRoutingModule)();
};
_Seite4PageRoutingModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _Seite4PageRoutingModule });
_Seite4PageRoutingModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
var Seite4PageRoutingModule = _Seite4PageRoutingModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Seite4PageRoutingModule, [{
    type: NgModule,
    args: [{
      imports: [RouterModule.forChild(routes)],
      exports: [RouterModule]
    }]
  }], null, null);
})();

// src/app/seite4/seite4.module.ts
var _Seite4PageModule = class _Seite4PageModule {
};
_Seite4PageModule.\u0275fac = function Seite4PageModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _Seite4PageModule)();
};
_Seite4PageModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _Seite4PageModule });
_Seite4PageModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
  CommonModule,
  FormsModule,
  IonicModule,
  Seite4PageRoutingModule
] });
var Seite4PageModule = _Seite4PageModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Seite4PageModule, [{
    type: NgModule,
    args: [{
      imports: [
        CommonModule,
        FormsModule,
        IonicModule,
        Seite4PageRoutingModule
      ],
      declarations: [Seite4Page]
    }]
  }], null, null);
})();
export {
  Seite4PageModule
};
//# debugId=2f5a7d64-eeea-5ffe-9de3-8666d156a013
//# sourceMappingURL=chunk-IVKDNDUE.js.map

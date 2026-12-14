import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RechneruebungPage } from './rechneruebung.page';

describe('RechneruebungPage', () => {
  let component: RechneruebungPage;
  let fixture: ComponentFixture<RechneruebungPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(RechneruebungPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

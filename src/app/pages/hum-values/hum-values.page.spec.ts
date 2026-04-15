import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HumValuesPage } from './hum-values.page';

describe('HumValuesPage', () => {
  let component: HumValuesPage;
  let fixture: ComponentFixture<HumValuesPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(HumValuesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

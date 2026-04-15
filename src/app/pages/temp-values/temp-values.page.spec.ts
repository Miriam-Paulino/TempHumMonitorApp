import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TempValuesPage } from './temp-values.page';

describe('TempValuesPage', () => {
  let component: TempValuesPage;
  let fixture: ComponentFixture<TempValuesPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(TempValuesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

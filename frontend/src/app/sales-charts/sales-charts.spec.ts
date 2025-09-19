import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SalesCharts } from './sales-charts';

describe('SalesCharts', () => {
  let component: SalesCharts;
  let fixture: ComponentFixture<SalesCharts>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SalesCharts]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SalesCharts);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

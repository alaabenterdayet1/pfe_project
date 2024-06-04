import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BassinsComponent } from './bassins.component';

describe('BassinsComponent', () => {
  let component: BassinsComponent;
  let fixture: ComponentFixture<BassinsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BassinsComponent]
    });
    fixture = TestBed.createComponent(BassinsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

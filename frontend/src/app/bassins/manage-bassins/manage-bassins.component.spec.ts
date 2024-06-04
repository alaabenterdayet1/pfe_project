import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageBassinsComponent } from './manage-bassins.component';

describe('ManageBassinsComponent', () => {
  let component: ManageBassinsComponent;
  let fixture: ComponentFixture<ManageBassinsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ManageBassinsComponent]
    });
    fixture = TestBed.createComponent(ManageBassinsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

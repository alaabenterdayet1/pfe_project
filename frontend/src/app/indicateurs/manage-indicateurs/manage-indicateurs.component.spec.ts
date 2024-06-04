import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageIndicateursComponent } from './manage-indicateurs.component';

describe('ManageIndicateursComponent', () => {
  let component: ManageIndicateursComponent;
  let fixture: ComponentFixture<ManageIndicateursComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ManageIndicateursComponent]
    });
    fixture = TestBed.createComponent(ManageIndicateursComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

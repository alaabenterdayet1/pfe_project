import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditBassinComponent } from './edit.component';

describe('EditComponent', () => {
  let component: EditBassinComponent;
  let fixture: ComponentFixture<EditBassinComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [EditBassinComponent]
    });
    fixture = TestBed.createComponent(EditBassinComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

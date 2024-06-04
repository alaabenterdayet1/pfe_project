import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CounterCardsComponent } from './counter-cards.component';

describe('CounterCardsComponent', () => {
  let component: CounterCardsComponent;
  let fixture: ComponentFixture<CounterCardsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CounterCardsComponent]
    });
    fixture = TestBed.createComponent(CounterCardsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

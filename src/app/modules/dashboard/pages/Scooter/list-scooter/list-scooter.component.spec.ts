import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListScooterComponent } from './list-scooter.component';

describe('ListScooterComponent', () => {
  let component: ListScooterComponent;
  let fixture: ComponentFixture<ListScooterComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ListScooterComponent]
    });
    fixture = TestBed.createComponent(ListScooterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

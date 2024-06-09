import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateScooterComponent } from './create-scooter.component';

describe('CreateScooterComponent', () => {
  let component: CreateScooterComponent;
  let fixture: ComponentFixture<CreateScooterComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CreateScooterComponent]
    });
    fixture = TestBed.createComponent(CreateScooterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

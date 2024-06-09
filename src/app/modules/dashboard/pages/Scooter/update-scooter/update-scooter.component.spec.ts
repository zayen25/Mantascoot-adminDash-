import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateScooterComponent } from './update-scooter.component';

describe('UpdateScooterComponent', () => {
  let component: UpdateScooterComponent;
  let fixture: ComponentFixture<UpdateScooterComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [UpdateScooterComponent]
    });
    fixture = TestBed.createComponent(UpdateScooterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

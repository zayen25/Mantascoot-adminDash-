import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RejectVerficationComponent } from './reject-verfication.component';

describe('RejectVerficationComponent', () => {
  let component: RejectVerficationComponent;
  let fixture: ComponentFixture<RejectVerficationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RejectVerficationComponent]
    });
    fixture = TestBed.createComponent(RejectVerficationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

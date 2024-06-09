import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListVerficationComponent } from './list-verfication.component';

describe('ListVerficationComponent', () => {
  let component: ListVerficationComponent;
  let fixture: ComponentFixture<ListVerficationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ListVerficationComponent]
    });
    fixture = TestBed.createComponent(ListVerficationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

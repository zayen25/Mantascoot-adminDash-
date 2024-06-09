import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListCircuitsComponent } from './list-circuits.component';

describe('ListCircuitsComponent', () => {
  let component: ListCircuitsComponent;
  let fixture: ComponentFixture<ListCircuitsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ListCircuitsComponent]
    });
    fixture = TestBed.createComponent(ListCircuitsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

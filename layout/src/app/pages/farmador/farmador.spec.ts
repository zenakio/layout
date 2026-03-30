import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Farmdor } from './farmador';

describe('Farmdor', () => {
  let component: Farmdor;
  let fixture: ComponentFixture<Farmdor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Farmdor],
    }).compileComponents();

    fixture = TestBed.createComponent(Farmdor);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Visitpage2 } from './visitpage2';

describe('Visitpage2', () => {
  let component: Visitpage2;
  let fixture: ComponentFixture<Visitpage2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Visitpage2]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Visitpage2);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

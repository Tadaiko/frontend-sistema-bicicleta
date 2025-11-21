import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PorEstacionamiento } from './por-estacionamiento';

describe('PorEstacionamiento', () => {
  let component: PorEstacionamiento;
  let fixture: ComponentFixture<PorEstacionamiento>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PorEstacionamiento]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PorEstacionamiento);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

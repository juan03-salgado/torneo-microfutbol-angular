import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JugadoresPendientesComponent } from './jugadores-pendientes.component';

describe('JugadoresPendientesComponent', () => {
  let component: JugadoresPendientesComponent;
  let fixture: ComponentFixture<JugadoresPendientesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JugadoresPendientesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(JugadoresPendientesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

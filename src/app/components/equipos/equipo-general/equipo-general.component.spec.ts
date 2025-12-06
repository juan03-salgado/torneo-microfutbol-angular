import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EquipoGeneralComponent } from './equipo-general.component';

describe('EquipoGeneralComponent', () => {
  let component: EquipoGeneralComponent;
  let fixture: ComponentFixture<EquipoGeneralComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EquipoGeneralComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EquipoGeneralComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

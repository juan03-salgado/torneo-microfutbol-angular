import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EquipoAddComponent } from './equipo-add.component';

describe('EquipoAddComponent', () => {
  let component: EquipoAddComponent;
  let fixture: ComponentFixture<EquipoAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EquipoAddComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EquipoAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

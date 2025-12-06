import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EquipoPutComponent } from './equipo-put.component';

describe('EquipoPutComponent', () => {
  let component: EquipoPutComponent;
  let fixture: ComponentFixture<EquipoPutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EquipoPutComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EquipoPutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JugadoresPutComponent } from './jugadores-put.component';

describe('JugadoresPutComponent', () => {
  let component: JugadoresPutComponent;
  let fixture: ComponentFixture<JugadoresPutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JugadoresPutComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(JugadoresPutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UsuariosPutComponent } from './usuarios-put.component';

describe('UsuariosPutComponent', () => {
  let component: UsuariosPutComponent;
  let fixture: ComponentFixture<UsuariosPutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UsuariosPutComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UsuariosPutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

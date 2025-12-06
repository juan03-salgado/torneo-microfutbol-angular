import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FasesPutComponent } from './fases-put.component';

describe('FasesPutComponent', () => {
  let component: FasesPutComponent;
  let fixture: ComponentFixture<FasesPutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FasesPutComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FasesPutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

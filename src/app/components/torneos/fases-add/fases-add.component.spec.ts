import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FasesAddComponent } from './fases-add.component';

describe('FasesAddComponent', () => {
  let component: FasesAddComponent;
  let fixture: ComponentFixture<FasesAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FasesAddComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FasesAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

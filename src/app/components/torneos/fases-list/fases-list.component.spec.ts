import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FasesListComponent } from './fases-list.component';

describe('FasesListComponent', () => {
  let component: FasesListComponent;
  let fixture: ComponentFixture<FasesListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FasesListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FasesListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

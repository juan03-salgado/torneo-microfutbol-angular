import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TorneosAddComponent } from './torneos-add.component';

describe('TorneosAddComponent', () => {
  let component: TorneosAddComponent;
  let fixture: ComponentFixture<TorneosAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TorneosAddComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TorneosAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomeDelegadoComponent } from './home-delegado.component';

describe('HomeDelegadoComponent', () => {
  let component: HomeDelegadoComponent;
  let fixture: ComponentFixture<HomeDelegadoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeDelegadoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HomeDelegadoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegistroReactive } from './registro-reactive';

describe('RegistroReactive', () => {
  let component: RegistroReactive;
  let fixture: ComponentFixture<RegistroReactive>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistroReactive],
    }).compileComponents();

    fixture = TestBed.createComponent(RegistroReactive);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

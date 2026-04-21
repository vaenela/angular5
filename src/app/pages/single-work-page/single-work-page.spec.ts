import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SingleWorkPage } from './single-work-page';

describe('SingleWorkPage', () => {
  let component: SingleWorkPage;
  let fixture: ComponentFixture<SingleWorkPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SingleWorkPage],
    }).compileComponents();

    fixture = TestBed.createComponent(SingleWorkPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

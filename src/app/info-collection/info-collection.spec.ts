import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InfoCollection } from './info-collection';

describe('InfoCollection', () => {
  let component: InfoCollection;
  let fixture: ComponentFixture<InfoCollection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InfoCollection]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InfoCollection);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

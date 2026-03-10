/*
* File: reseercher,spec.ts
* Author: Varga Lívia 
* Copyright: 2025, Varga Lívia
* Group: Szoft II/2/E
* Date: 2026-03-10
* Github: Varga Lívia
* Licenc: MIT
*/

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Researcher } from './researcher';

describe('Researcher', () => {
  let component: Researcher;
  let fixture: ComponentFixture<Researcher>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Researcher]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Researcher);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});


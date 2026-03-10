/*
* File: researcher,spec.ts
* Author: Varga Lívia 
* Copyright: 2025, Varga Lívia
* Group: Szoft II/2/E
* Date: 2026-03-10
* Github: Varga Lívia
* Licenc: MIT
*/

import { TestBed } from '@angular/core/testing';

import { Researcher } from './researcher';

describe('Researcher', () => {
  let service: Researcher;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Researcher);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});


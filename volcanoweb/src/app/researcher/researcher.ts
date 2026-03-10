/*
* File: researcher.ts
* Author: Varga Lívia 
* Copyright: 2025, Varga Lívia
* Group: Szoft II/2/E
* Date: 2026-03-10
* Github: Varga Lívia
* Licenc: MIT
*/

import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Researcher, ResearcherService } from './researcher.service';

@Component({
  selector: 'app-researcher',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './researcher.html',
  styleUrl: './researcher.css',
})
export class ResearcherComponent implements OnInit {
  researchers: Researcher[] = [];
  loading = false;
  errorMessage = '';

  constructor(
    private readonly researcherService: ResearcherService,
    private readonly cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadResearchers();
  }

  loadResearchers(): void {
    this.loading = true;
    this.errorMessage = '';

    this.researcherService.getResearchers().subscribe({
      next: (items) => {
        this.researchers = items;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.errorMessage = 'Nem sikerult betolteni a kutatokat.';
        this.loading = false;
        this.cdr.detectChanges();
      },
    });
  }
}


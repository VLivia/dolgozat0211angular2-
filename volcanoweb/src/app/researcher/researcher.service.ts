/*
* File: researcher,service.ts
* Author: Varga Lívia 
* Copyright: 2025, Varga Lívia
* Group: Szoft II/2/E
* Date: 2026-03-10
* Github: Varga Lívia
* Licenc: MIT
*/

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable, timeout } from 'rxjs';

export interface Researcher {
  id: number;
  full_name: string;
  affiliation: string;
  experience_years: number;
  specialty: string;
}

interface ApiResponse<T> {
  success: boolean;
  data: T;
}

@Injectable({ providedIn: 'root' })
export class ResearcherService {
  private readonly apiUrl = 'http://127.0.0.1:8000/api/researchers';

  constructor(private readonly http: HttpClient) {}

  getResearchers(): Observable<Researcher[]> {
    return this.http
      .get<ApiResponse<any[]> | any[]>(this.apiUrl)
      .pipe(
        timeout(8000),
        map((response) => {
          const rawItems = Array.isArray(response)
            ? response
            : (response?.data ?? []);

          return rawItems.map((item) => ({
            id: item.id,
            full_name: item.full_name,
            affiliation: item.affiliation,
            experience_years: item.experience_years,
            specialty: item.specialty ?? item.specialization ?? '',
          }));
        })
      );
  }
}

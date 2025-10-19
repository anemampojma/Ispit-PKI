import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Toy } from '../models/toy.model';

@Injectable({
  providedIn: 'root'
})
export class ToyService {
  private baseUrl = 'https://toy.pequla.com/api';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Toy[]> {
    return this.http.get<Toy[]>(`${this.baseUrl}/toy`);
  }

  getById(id: number): Observable<Toy> {
    return this.http.get<Toy>(`${this.baseUrl}/toy/${id}`);
  }

  getByPermalink(permalink: string): Observable<Toy> {
    return this.http.get<Toy>(`${this.baseUrl}/toy/permalink/${permalink}`);
  }

  getAgeGroups(): Observable<string[]> {
    return this.http.get<string[]>(`${this.baseUrl}/age-group`);
  }

  getToyTypes(): Observable<string[]> {
    return this.http.get<string[]>(`${this.baseUrl}/type`);
  }
}

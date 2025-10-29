import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FilmeService {
  private apiUrl = ' http://www.omdbapi.com/?i=tt3896198&apikey=4344667e'; 

  constructor(private http: HttpClient) { }

  buscarFilmes(titulo: string): Observable<any> {
    return this.http.get(`${this.apiUrl}s=${titulo}`);
  }
}


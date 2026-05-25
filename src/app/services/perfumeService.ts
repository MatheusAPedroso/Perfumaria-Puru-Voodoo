import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Perfume } from './types/types';



@Injectable({
  providedIn: 'root',
})
export class PerfumeService {

  private readonly API = "http://localhost:3000/perfumes"

  constructor(private http:HttpClient){}

  listar(): Observable<Perfume[]>{

    return this.http.get<Perfume[]>(this.API);
  }

  incluir(perfume: Perfume): Observable<Perfume>{

    return this.http.post<Perfume>(this.API, perfume)
  }

  buscarPorId(id: number): Observable<Perfume>{
    return this.http.get<Perfume>(`${this.API}/${id}`);
  }

  excluir(id: number): Observable<Perfume>{

    return this.http.delete<Perfume>(`${this.API}/${id}`);
  }

  editar(perfume: Perfume): Observable<Perfume>{
      const url = `${this.API}/${perfume.id}`;
      return this.http.put<Perfume>(url, perfume);
  }
}

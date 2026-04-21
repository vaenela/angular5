import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class WorkService {
  private http = inject(HttpClient);

  getAllWorks() {
    return this.http.get<Work[]>('work.json')
  }

  getWorkById(id: number) {
    return this.http.get<Work[]>('work.json').pipe(map((works) => works.find((work) => work.id === id)))
  }
}

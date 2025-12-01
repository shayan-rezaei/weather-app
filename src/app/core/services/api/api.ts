import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { data } from '../../../shared/components/search/type';

@Injectable({
  providedIn: 'root',
})
export class Api {
  private apiKey = '0565318991178c3cc55e98f1d2b01877';
  private baseUrl = 'https://api.openweathermap.org/data/2.5/weather';

  constructor(private http: HttpClient) {}

  fetchData(city: string) {
    return this.http.get<data>(`${this.baseUrl}?q=${city}&appid=${this.apiKey}&units=metric`);
  }
}

import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Country } from '../components/interfaces/country.interface';

@Injectable({
  providedIn: 'root'
})
export class CountryService {
  private readonly baseUrl = 'https://restcountries.com/v3.1';

  constructor(private readonly http: HttpClient) {}

  getCountries(): Observable<Country[]> {
    // Solicitar solo los campos necesarios para la lista (name, capital, flags)
    return this.http.get<Country[]>(`${this.baseUrl}/all?fields=name,capital,flags`);
  }

  getCountryByName(name: string): Observable<Country> {
    return this.http
      .get<Country[]>(`${this.baseUrl}/name/${encodeURIComponent(name)}?fullText=true`)
      .pipe(map((countries) => countries[0]));
  }
}

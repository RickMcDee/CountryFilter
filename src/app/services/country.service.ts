import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Country } from '../models/country.model';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class CountryService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'https://api.themoviedb.org/3/configuration/countries';

  getCountries(): Observable<Country[]> {
    return this.http.get<Country[]>(this.apiUrl, {
      params: { api_key: environment.tmdbApiKey },
    });
  }
}

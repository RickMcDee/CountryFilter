import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MovieResponse } from '../models/movie.model';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class MovieService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'https://api.themoviedb.org/3/discover/movie';

  getMoviesByCountry(countryCode: string, page: number = 1): Observable<MovieResponse> {
    return this.http.get<MovieResponse>(this.apiUrl, {
      params: {
        api_key: environment.tmdbApiKey,
        language: 'de-DE',
        sort_by: 'popularity.desc',
        with_origin_country: countryCode,
        page,
      },
    });
  }
}

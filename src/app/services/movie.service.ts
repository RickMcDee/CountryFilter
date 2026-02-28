import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MovieDetail, MovieResponse } from '../models/movie.model';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class MovieService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'https://api.themoviedb.org/3';

  getMoviesByCountry(countryCode: string, page: number = 1): Observable<MovieResponse> {
    return this.http.get<MovieResponse>(`${this.baseUrl}/discover/movie`, {
      params: {
        api_key: environment.tmdbApiKey,
        language: 'de-DE',
        sort_by: 'popularity.desc',
        with_origin_country: countryCode,
        page,
      },
    });
  }

  getMovieDetail(movieId: number): Observable<MovieDetail> {
    return this.http.get<MovieDetail>(`${this.baseUrl}/movie/${movieId}`, {
      params: {
        api_key: environment.tmdbApiKey,
        append_to_response: 'watch/providers',
        language: 'de-DE',
      },
    });
  }
}

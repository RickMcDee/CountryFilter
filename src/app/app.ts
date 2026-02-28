import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { DecimalPipe, SlicePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { firstValueFrom } from 'rxjs';
import { resource } from '@angular/core';
import { CountryService } from './services/country.service';
import { MovieService } from './services/movie.service';

@Component({
  selector: 'app-root',
  imports: [FormsModule, SlicePipe, DecimalPipe],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  private readonly countryService = inject(CountryService);
  private readonly movieService = inject(MovieService);
  private readonly dialogEl = viewChild<ElementRef<HTMLDialogElement>>('movieDialog');

  protected readonly countriesResource = resource({
    loader: () => firstValueFrom(this.countryService.getCountries()),
  });

  protected readonly countries = computed(() =>
    [...(this.countriesResource.value() ?? [])].sort((a, b) =>
      a.english_name.localeCompare(b.english_name),
    ),
  );

  protected selectedCountry = signal<string>('');
  protected currentPage = signal<number>(1);
  protected selectedMovieId = signal<number | null>(null);

  protected readonly moviesResource = resource({
    params: () => {
      const country = this.selectedCountry();
      if (!country) return undefined;
      return { country, page: this.currentPage() };
    },
    loader: ({ params }) =>
      firstValueFrom(this.movieService.getMoviesByCountry(params.country, params.page)),
  });

  protected readonly movieDetailResource = resource({
    params: () => {
      const id = this.selectedMovieId();
      return id !== null ? id : undefined;
    },
    loader: ({ params: movieId }) =>
      firstValueFrom(this.movieService.getMovieDetail(movieId)),
  });

  constructor() {
    effect(() => {
      const el = this.dialogEl()?.nativeElement;
      if (!el) return;
      if (this.selectedMovieId() !== null) {
        el.showModal();
      } else {
        el.close();
      }
    });
  }

  protected onCountryChange(country: string): void {
    this.currentPage.set(1);
    this.selectedCountry.set(country);
  }

  protected prevPage(): void {
    this.currentPage.update((p) => p - 1);
  }

  protected nextPage(): void {
    this.currentPage.update((p) => p + 1);
  }

  protected openDialog(movieId: number): void {
    this.selectedMovieId.set(movieId);
  }

  protected closeDialog(): void {
    this.selectedMovieId.set(null);
  }

  protected onDialogBackdropClick(event: MouseEvent): void {
    if ((event.target as HTMLElement).tagName === 'DIALOG') {
      this.closeDialog();
    }
  }
}

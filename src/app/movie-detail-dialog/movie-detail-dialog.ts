import {
  ChangeDetectionStrategy,
  Component,
  effect,
  ElementRef,
  inject,
  input,
  output,
  viewChild,
} from '@angular/core';
import { DecimalPipe, SlicePipe } from '@angular/common';
import { firstValueFrom } from 'rxjs';
import { resource } from '@angular/core';
import { MovieService } from '../services/movie.service';

@Component({
  selector: 'app-movie-detail-dialog',
  imports: [DecimalPipe, SlicePipe],
  templateUrl: './movie-detail-dialog.html',
  styleUrl: './movie-detail-dialog.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MovieDetailDialog {
  private readonly movieService = inject(MovieService);
  private readonly dialogEl = viewChild<ElementRef<HTMLDialogElement>>('movieDialog');

  readonly movieId = input<number | null>(null);
  readonly closed = output<void>();

  protected readonly movieDetailResource = resource({
    params: () => {
      const id = this.movieId();
      return id !== null ? id : undefined;
    },
    loader: ({ params: movieId }) =>
      firstValueFrom(this.movieService.getMovieDetail(movieId)),
  });

  constructor() {
    effect(() => {
      const el = this.dialogEl()?.nativeElement;
      if (!el) return;
      if (this.movieId() !== null) {
        el.showModal();
      } else {
        el.close();
      }
    });
  }

  protected closeDialog(): void {
    this.closed.emit();
  }

  protected onBackdropClick(event: MouseEvent): void {
    if ((event.target as HTMLElement).tagName === 'DIALOG') {
      this.closeDialog();
    }
  }
}

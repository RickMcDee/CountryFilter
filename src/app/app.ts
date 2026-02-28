import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { firstValueFrom } from 'rxjs';
import { resource } from '@angular/core';
import { CountryService } from './services/country.service';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  private readonly countryService = inject(CountryService);

  protected readonly countriesResource = resource({
    loader: () => firstValueFrom(this.countryService.getCountries()),
  });

  protected selectedCountry = signal<string>('');
}

import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { CountryService } from '../../services/country.service';
import { Country } from '../../components/interfaces/country.interface';
import { HeroComponent } from '../../components/hero/hero.component';
import { CardComponent } from '../../components/card/card.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [HeroComponent, CardComponent],
  template: `
    <div class="container mx-auto py-8 px-4">
      <div class="flex flex-col items-center justify-center">
        <app-hero [total]="totalCountries()" />
      </div>

      @if (isLoading()) {
        <div class="flex flex-col items-center justify-center min-h-[280px] rounded-xl border border-dashed border-gray-300 bg-base-100 p-10">
          <span class="loading loading-spinner loading-xl text-primary"></span>
          <p class="mt-4 text-gray-500">Cargando países...</p>
        </div>
      } @else {
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          @for (country of countries(); track country.name.common) {
            <app-card [country]="country" [total]="totalCountries()" />
          } @empty {
            <div class="flex flex-col items-center justify-center w-full py-12">
              <div class="alert alert-warning text-center">No se encontraron países.</div>
            </div>
          }
        </div>
      }
    </div>
  `
})
export class HomeComponent implements OnInit {
  private readonly countryService = inject(CountryService);

  countries = signal<Country[]>([]);
  isLoading = signal(true);
  totalCountries = computed(() => this.countries().length);

  ngOnInit(): void {
    this.countryService.getCountries().subscribe({
      next: (data) => {
        console.log('Datos recibidos:', data);
        setTimeout(() => {
          this.countries.set(data); // <-- llena la señal con los datos recibidos
          this.isLoading.set(false);
        }, 2000);
      },
      error: (err) => {
        console.error('Error al obtener países:', err);
        this.isLoading.set(false);
      }
    });
  }
}

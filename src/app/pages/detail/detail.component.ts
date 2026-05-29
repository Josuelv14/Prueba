import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DecimalPipe } from '@angular/common';
import { CountryService } from '../../services/country.service';
import { ItemCacheService } from '../../services/item-cache.service';
import { Country } from '../../components/interfaces/country.interface';

@Component({
  selector: 'app-detail',
  standalone: true,
  imports: [RouterLink, DecimalPipe],
  template: `
    <div class="max-w-5xl mx-auto p-4">
      @if (isLoading()) {
        <div class="flex flex-col items-center justify-center min-h-[300px]">
          <span class="loading loading-spinner loading-lg text-primary"></span>
          <p class="mt-4 text-gray-500">Cargando información del país...</p>
        </div>
      } @else if (country()) {
        <div class="card bg-base-100 shadow-xl border border-gray-200">
          <figure>
            <img [src]="country()?.flags?.png" [alt]="country()?.flags?.alt || country()?.name?.common" class="w-full h-72 object-cover" />
          </figure>
          <div class="card-body">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 class="card-title">{{ country()?.name?.common }}</h2>
                <p class="text-sm text-gray-500">{{ country()?.name?.official }}</p>
              </div>
              <span class="badge badge-secondary">Total: {{ total() ?? 'N/A' }}</span>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div>
                <p><strong>Capital:</strong> {{ country()?.capital?.[0] || 'N/A' }}</p>
                <p><strong>Población:</strong> {{ country()?.population | number }}</p>
              </div>
              <div>
                <p><strong>Mapa:</strong></p>
                <a class="link link-primary" [href]="country()?.maps?.googleMaps" target="_blank" rel="noreferrer">
                  Ver en Google Maps
                </a>
              </div>
            </div>

            <div class="mt-6">
              <p class="font-semibold">Cache key:</p>
              <p class="text-sm text-gray-600">item-cache-{{ country()?.name?.common }}</p>
            </div>

            <div class="card-actions justify-end mt-6">
              <a routerLink="/" class="btn btn-outline btn-primary">Volver al listado</a>
            </div>
          </div>
        </div>
      } @else {
        <div class="alert alert-error">
          <span>No se encontró el país solicitado.</span>
        </div>
      }
    </div>
  `
})
export class DetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly countryService = inject(CountryService);
  private readonly itemCacheService = inject(ItemCacheService);

  country = signal<Country | null>(null);
  total = signal<number | null>(null);
  isLoading = signal(true);

  constructor() {
    this.loadCountry();
  }

  private loadCountry(): void {
    const id = this.route.snapshot.paramMap.get('id') ?? '';
    const totalParam = this.route.snapshot.queryParamMap.get('total');
    this.total.set(totalParam ? Number(totalParam) : null);

    if (!id) {
      this.isLoading.set(false);
      return;
    }

    this.countryService.getCountryByName(id).subscribe({
      next: (country) => {
        this.country.set(country);
        this.itemCacheService.save(`item-cache-${country.name.common}`, country);
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
      }
    });
  }
}

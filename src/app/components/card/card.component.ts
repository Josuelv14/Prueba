import { Component, input } from '@angular/core';
import { Country } from '../interfaces/country.interface';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="card card-compact bg-base-100 shadow-xl hover:shadow-2xl transition-all border border-gray-200">
      <figure class="cursor-pointer" [routerLink]="['/details', country().name.common]" [queryParams]="{ total: total() }">
        <img [src]="country().flags.png" [alt]="country().flags.alt" class="h-40 w-full object-cover" />
      </figure>
      
      <div class="card-body">
        <h2 class="card-title cursor-pointer hover:text-primary" 
            [routerLink]="['/details', country().name.common]" [queryParams]="{ total: total() }">
          {{ country().name.common }}
        </h2>
        
        <p><strong>Capital:</strong> {{ country().capital[0] || 'N/A' }}</p>
        <p><strong>Oficial:</strong> {{ country().name.official }}</p>
      </div>
    </div>
  `
})
export class CardComponent {
  country = input.required<Country>();
  total = input.required<number>();
}
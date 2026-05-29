import { Component, input } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  template: `
    <div class="hero bg-slate-900 text-white py-10 mb-8 rounded-box shadow-md">
      <div class="hero-content text-center flex flex-col items-center justify-center">
        <div class="max-w-md">
          <h1 class="text-3xl font-bold text-center">Listado de Países</h1>
          
          @if (total() !== undefined) {
            <p class="py-6 text-xl">Total de registros: <span class="badge badge-primary badge-lg">{{ total() }}</span></p>
          } @else {
            <p class="py-6 text-error font-bold italic">ERROR EN TOTAL</p>
          }
        </div>
      </div>
    </div>
  `
})
export class HeroComponent {
  total = input<number | string>();
}
import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  template: `
    <div class="navbar bg-base-100 shadow-md">
      <div class="flex-1">
        <a class="btn btn-ghost normal-case text-xl">Josué — Programación Web — Examen</a>
      </div>
      <div class="flex-none">
        <a class="btn btn-ghost" href="https://github.com" target="_blank" rel="noreferrer">GitHub</a>
      </div>
    </div>
  `
})
export class HeaderComponent {}

import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ItemCacheService {
  private get isLocalStorageAvailable(): boolean {
    return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
  }

  save(key: string, data: unknown): void {
    if (!this.isLocalStorageAvailable) {
      return;
    }

    localStorage.setItem(key, JSON.stringify(data));
  }

  getById<T = unknown>(key: string): T | null {
    if (!this.isLocalStorageAvailable) {
      return null;
    }

    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  }
}

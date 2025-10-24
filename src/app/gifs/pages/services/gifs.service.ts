import { Injectable, inject, signal, effect, computed } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Gif, GiphyResponse } from '../interfaces/giphy.interfaces';
import { environment } from '../../../environment/environment';

@Injectable({
  providedIn: 'root'
})
export class GifsService {
  private http = inject(HttpClient);
  private apiKey = environment.apiKey;
  private serviceUrl = 'https://api.giphy.com/v1/gifs';

  private _tagsHistory = signal<string[]>(this.loadHistory());
  private _gifList = signal<Gif[]>([]);
  private _isLoading = signal<boolean>(false);

  public tagsHistory = computed(() => this._tagsHistory());
  public gifList = computed(() => this._gifList());
  public isLoading = computed(() => this._isLoading());

  private saveHistoryEffect = effect(() => {
    localStorage.setItem('history', JSON.stringify(this._tagsHistory()));
  });

  constructor() {
    if (this._tagsHistory().length > 0) {
      this.searchTag(this._tagsHistory()[0]);
    }
  }

  private loadHistory(): string[] {
    const history = localStorage.getItem('history');
    return history ? JSON.parse(history) : [];
  }

  private organizeHistory(tag: string): void {
    tag = tag.toLowerCase().trim();
    if (tag.length === 0) return;

    this._tagsHistory.update(currentHistory => {
      const updatedHistory = currentHistory.filter(oldTag => oldTag !== tag);
      return [tag, ...updatedHistory].slice(0, 10);
    });
  }

  searchTag(tag: string): void {
    if (tag.trim().length === 0) return;
    this.organizeHistory(tag);
    this._isLoading.set(true);

    const params = new HttpParams()
      .set('api_key', this.apiKey)
      .set('limit', '12')
      .set('q', tag);

    this.http.get<GiphyResponse>(`${this.serviceUrl}/search`, { params })
      .subscribe({
        next: (resp) => {
          this._gifList.set(resp.data);
          this._isLoading.set(false);
        },
        error: (err) => {
          console.error('Error fetching GIFs:', err);
          this._gifList.set([]);
          this._isLoading.set(false);
        }
      });
  }
}
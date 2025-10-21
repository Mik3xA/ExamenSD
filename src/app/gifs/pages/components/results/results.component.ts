import { Component, inject } from '@angular/core';
import { GifsService } from '../../services/gifs.service';
import { GifCardComponent } from '../gif-card/gif-card.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'gifs-results',
  standalone: true,
  imports: [CommonModule, GifCardComponent],
  template: `
    <div class="mt-4">
      @if (gifsService.isLoading()) {
        <div class="flex justify-center items-center h-64">
          <p class="text-xl text-gray-500">Loading...</p>
        </div>
      }

      @if (!gifsService.isLoading() && gifs().length > 0) {
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          @for (gif of gifs(); track gif.id) {
            <gifs-card [gif]="gif" />
          }
        </div>
      }

      @if (!gifsService.isLoading() && gifs().length === 0) {
        <div class="flex justify-center items-center h-64">
          <p class="text-xl text-gray-500">No GIFs found for this search.</p>
        </div>
      }
    </div>
  `,
})
export class ResultsComponent {
  public gifsService = inject(GifsService);
  public gifs = this.gifsService.gifList;
}
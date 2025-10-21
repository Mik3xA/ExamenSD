import { Component, Input } from '@angular/core';
import { Gif } from '../../interfaces/giphy.interfaces';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'gifs-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-300 hover:scale-105">
      @if (gif) {
        <img
          [src]="gif.images.downsized_medium.url"
          [alt]="gif.title || 'GIF'"
          class="w-full h-48 object-cover"
          loading="lazy"
        >
        <div class="p-2">
          <p class="text-sm text-gray-700 truncate" [title]="gif.title || 'No Title'">
            {{ gif.title || 'No Title' }}
          </p>
        </div>
      } @else {
        <div class="w-full h-48 bg-gray-200 flex items-center justify-center">
          <span class="text-gray-500">No GIF data</span>
        </div>
      }
    </div>
  `,
})
export class GifCardComponent {
  @Input({ required: true }) gif: Gif | null = null;
}
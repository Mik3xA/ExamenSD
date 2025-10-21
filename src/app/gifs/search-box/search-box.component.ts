import { Component, inject } from '@angular/core';
import { GifsService } from '../pages/services/gifs.service'; 

@Component({
  selector: 'gifs-search-box',
  standalone: true,
  imports: [],
  template: `
    <div class="mb-4">
      <input
        type="text"
        class="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
        placeholder="Search GIFs..."
        #txtQuery
        (keyup.enter)="searchTag(txtQuery.value); txtQuery.value = ''"
      >
    </div>
  `,
})
export class SearchBoxComponent {
  private gifsService = inject(GifsService);

  searchTag(newTag: string): void {
    this.gifsService.searchTag(newTag);
  }
}
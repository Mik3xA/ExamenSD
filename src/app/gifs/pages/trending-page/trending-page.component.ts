import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { ResultsComponent } from '../components/results/results.component';
import { GifsService } from '../services/gifs.service';

@Component({
  selector: 'app-trending-page',
  standalone: true,
  imports: [ResultsComponent],
  template: `
    <h2 class="text-2xl font-semibold mb-4 text-gray-800">Trending GIFs</h2>
    <gifs-results></gifs-results>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class TrendingPageComponent implements OnInit {
  private gifsService = inject(GifsService);

  ngOnInit(): void {
    if(this.gifsService.tagsHistory().length === 0) {
      this.gifsService.searchTag('trending');
    }
  }
}
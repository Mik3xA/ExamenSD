import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ResultsComponent } from '../components/results/results.component';

@Component({
  selector: 'app-search-page',
  standalone: true,
  imports: [ResultsComponent],
  template: `
    <h2 class="text-2xl font-semibold mb-4 text-gray-800">Search Results</h2>
    <gifs-results></gifs-results>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class SearchPageComponent { }
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { environment } from '../../../../../environment/environment';

@Component({
  selector: 'app-gifs-side-menu-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './gifs-side-menu-header.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GifsSideMenuHeaderComponent {
  public appVersion = environment.appVersion;
  public isProd = environment.production;
}
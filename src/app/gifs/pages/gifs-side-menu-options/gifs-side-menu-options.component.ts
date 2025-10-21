import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { GifsSideMenuOptionComponent } from '../gifs-side-menu-option/gifs-side-menu-option.component';
import { GifsService } from '../services/gifs.service';

interface MenuOption {
  icon: string;
  title: string;
  subtitle: string;
  router: string;
}

@Component({
  selector: 'app-gifs-side-menu-options',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    GifsSideMenuOptionComponent
  ],
  templateUrl: './gifs-side-menu-options.component.html',
})
export class GifsSideMenuOptionsComponent {
  public gifsService = inject(GifsService);

  public menuOptions: MenuOption[] = [
    {
      icon: 'fa-solid fa-gauge',
      title: 'Dashboard',
      subtitle: 'Data and stats',
      router: '/dashboard'
    },
    {
      icon: 'fa-solid fa-chart-line',
      title: 'Trending',
      subtitle: 'The best gifs',
      router: '/dashboard/trending'
    },
    {
      icon: 'fa-solid fa-magnifying-glass',
      title: 'Search',
      subtitle: 'Find your gifs',
      router: '/dashboard/search'
    },
  ];

  searchFromHistory(tag: string): void {
    this.gifsService.searchTag(tag);
  }
}
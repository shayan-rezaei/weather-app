import { Component, signal } from '@angular/core';
import { data } from './type';
import { Api } from '../../../core/services/api/api';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search',
  imports: [FormsModule],
  templateUrl: './search.html',
  styleUrl: './search.css',
})
export class Search {
  title = signal<string>('');
  data = signal<data | null>(null);

  constructor(private api: Api) {}

  updateTitle(title: string) {
    this.api.fetchData(title).subscribe((res) => {
      this.data.set(res);
    });
  }
}

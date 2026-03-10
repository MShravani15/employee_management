import { Component, EventEmitter, Input, Output } from '@angular/core';
import { pageCount } from '../../../core/utils/pagination';

@Component({
  selector: 'app-pagination',
  standalone: false,
  templateUrl: './pagination.component.html',
  styleUrls: ['./pagination.component.scss']
})
export class PaginationComponent {
  @Input() totalItems = 0;
  @Input() pageSize = 10;
  @Input() pageIndex = 0;
  @Output() pageChange = new EventEmitter<{ pageIndex: number }>();

  get pages(): number[] {
    const count = pageCount(this.totalItems, this.pageSize);
    return Array.from({ length: count }, (_, i) => i);
  }

  goTo(p: number) {
    this.pageChange.emit({ pageIndex: p });
  }
  prev() {
    if (this.pageIndex > 0) this.goTo(this.pageIndex - 1);
  }
  next() {
    if (this.pageIndex < this.pages.length - 1) this.goTo(this.pageIndex + 1);
  }
}
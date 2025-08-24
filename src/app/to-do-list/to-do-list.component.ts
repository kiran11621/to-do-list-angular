import { Component, Output, Input, EventEmitter } from '@angular/core';
import {CommonModule} from '@angular/common';
@Component({
  selector: 'app-to-do-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './to-do-list.component.html',
  styleUrl: './to-do-list.component.css'
})
export class ToDoListComponent {
  @Input() items: string[] = [];
  @Output() edit = new EventEmitter<number>();
  @Output() delete = new EventEmitter<number>();

  onEdit(index: number) {
    this.edit.emit(index);
  }
  
  onDelete(index: number) {
    this.delete.emit(index);
  }
}

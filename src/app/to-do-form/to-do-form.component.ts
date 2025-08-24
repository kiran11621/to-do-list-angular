import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-to-do-form',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './to-do-form.component.html',
  styleUrl: './to-do-form.component.css'
})
export class ToDoFormComponent {
  @Input() itemToEdit: string = '';
  @Input() isEditMode: boolean = false;
  @Output() add = new EventEmitter<string>();
  @Output() update = new EventEmitter<string>();

  inputValue: string = '';

  ngOnChanges() {
    this.inputValue = this.itemToEdit;
  }

  onAdd() {
    if(this.inputValue.trim()) {
      this.add.emit(this.inputValue.trim());
      this.inputValue = '';
    }
  }

  onUpdate() {
    if(this.inputValue.trim()) {
      this.update.emit(this.inputValue.trim());
      this.inputValue = '';
    }
  }
}

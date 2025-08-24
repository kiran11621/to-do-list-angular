import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from "./header/header.component";
import { ToDoListComponent } from "./to-do-list/to-do-list.component";
import { ToDoFormComponent } from "./to-do-form/to-do-form.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, ToDoListComponent, ToDoFormComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'to-do-angular';
  items: string[] = [];
  editIndex: number | null = null;
  editItemValue: string = '';

  handleAddItem(newItem: string) {
    this.items.push(newItem);
  }

  handleDeleteItem(index: number) {
    this.items.splice(index, 1);
    if (this.editIndex === index) {
      this.editIndex = null;
      this.editItemValue = '';
    }
  }

  handleEditItem(index: number) {
    console.debug("Editing item at index: " + index);
    this.editIndex = index;
    this.editItemValue = this.items[index];
  }

  handleUpdateItem(updatedItem: string) {
    if (this.editIndex !== null) {
      this.items[this.editIndex] = updatedItem;
      this.editIndex = null;
      this.editItemValue = '';
    }
  }
}

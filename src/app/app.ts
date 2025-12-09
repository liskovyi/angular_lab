import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { TodoService } from './todo.service'; 
import { TodoItemComponent } from './todo-item/todo-item.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html', 
  styleUrls: ['./app.component.css'], 
  imports: [
    CommonModule, 
    ReactiveFormsModule,
    TodoItemComponent,
  ],
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  private fb = inject(FormBuilder);
  protected todoService = inject(TodoService); 

  todoForm = this.fb.group({
    text: ['', Validators.required],
  });

  addTodo(): void {
    if (this.todoForm.valid) {
      this.todoService.addTodo(this.todoForm.value.text!.trim());
      this.todoForm.reset({ text: '' }); 
    }
  }
  
  setFilter(filter: 'all' | 'active' | 'completed'): void {
      this.todoService.setFilter(filter);
  }
}
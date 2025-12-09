import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy } from '@angular/core';

interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: Date;
}

@Component({
  selector: 'app-todo-item',
  templateUrl: './todo-item.component.html', 
  styleUrls: ['./todo-item.component.css'], 
  imports: [CommonModule],
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush, 
})
export class TodoItemComponent {
  @Input({ required: true }) todo!: Todo; 

  @Output() toggle = new EventEmitter<string>(); 

  @Output() remove = new EventEmitter<string>(); 
}
import { Injectable, signal, computed, effect } from '@angular/core';

interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: Date;
}

type TodoFilter = 'all' | 'active' | 'completed';

@Injectable({ providedIn: 'root' })
export class TodoService {
    private todos = signal<Todo[]>(this.loadTodos());

    public filter = signal<TodoFilter>('all'); 

    public filteredTodos = computed(() => {
        const currentFilter = this.filter();
        const allTodos = this.todos();

        switch (currentFilter) {
            case 'active':
                return allTodos.filter(todo => !todo.completed);
            case 'completed':
                return allTodos.filter(todo => todo.completed);
            case 'all':
            default:

            return allTodos.sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
        }
    });
    
    public activeCount = computed(() => this.todos().filter(todo => !todo.completed).length);

    constructor() {

        effect(() => {

            const todosToStore = this.todos().map(t => ({
             ...t,
             createdAt: t.createdAt.toISOString()
         }));
         localStorage.setItem('angular_todo_list', JSON.stringify(todosToStore));
      }, { allowSignalWrites: true });
    }

    private loadTodos(): Todo[] {
      try {
        const storedTodos = localStorage.getItem('angular_todo_list');
        if (storedTodos) {
          return JSON.parse(storedTodos).map((t: any) => ({
             ...t,
             createdAt: new Date(t.createdAt)
          }));
        }
      } catch (e) {
        console.error("Error loading todos from localStorage:", e);
      }
      
      return [
        { id: crypto.randomUUID(), text: 'Create a fully functional Todo App', completed: true, createdAt: new Date() },
        { id: crypto.randomUUID(), text: 'Implement Angular Signals for state management', completed: false, createdAt: new Date() },
        { id: crypto.randomUUID(), text: 'Add beautiful CSS styling', completed: false, createdAt: new Date() },
      ];
    }
    
    addTodo(text: string): void {
      const newTodo: Todo = {
        id: crypto.randomUUID(),
        text: text,
        completed: false,
        createdAt: new Date(),
      };
      this.todos.update(items => [...items, newTodo]);
    }

    toggleTodo(id: string): void {
      const updatedTodos = this.todos().map(todo => 
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      );
      this.todos.set(updatedTodos);
    }
    
    removeTodo(id: string): void {
      const updatedTodos = this.todos().filter(todo => todo.id !== id);
      this.todos.set(updatedTodos);
    }
    
    setFilter(newFilter: TodoFilter): void {
        this.filter.set(newFilter);
    }
}
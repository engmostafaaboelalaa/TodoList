import { inject, Injectable, signal } from '@angular/core';
import { TodoInterface } from '../types/todo.interface';
import { filterEnum } from '../types/filter.enum';


@Injectable({
  providedIn: 'root'
})
export class TodosService {
  todosSig = signal<TodoInterface[]>([]);
  filterSig = signal<filterEnum>(filterEnum.all)
  constructor() { }


  //tghis function to add recored to todosSig array
  AddTodo(text:string)
  {
    const newTodo:TodoInterface = {
      text:text,
      isCompleted:false,
      id:Math.random().toString(16)
    }
    this.todosSig.update((todos) => [...todos , newTodo]);
    console.log(this.todosSig());
  }

  changeFilter(filterName:filterEnum)
  {
    this.filterSig.set(filterName);
  }

  changeTodoText(id:string , text:string)
  {
    this.todosSig.update((todos)=>todos.map((todo)=> todo.id == id ? {...todo , text} : todo));
  }

  removeTodo(id:string)
  {
    this.todosSig.update((todos)=>todos.filter((todo)=> todo.id !== id));
  }
  toggleTodo(id:string)
  {
    this.todosSig.update((todos)=>todos.map((todo)=> todo.id === id ? {...todo , isCompleted: !todo.isCompleted} : todo));
  }

  toggleAllTodos(isCompleted:boolean)
  {
    this.todosSig.update((todos)=> todos.map((todo)=> ({...todo , isCompleted})));
  }
}

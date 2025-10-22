import { Component, computed, inject } from '@angular/core';
import { TodosService } from '../../services/todos.service';
import { CommonModule } from '@angular/common';
import { filterEnum } from '../../types/filter.enum';
import { TodoComponent } from '../todo/todo.component';

@Component({
  selector: 'app-main',
  imports: [CommonModule , TodoComponent],
  templateUrl: './main.component.html',
  styleUrl: './main.component.css'
})
export class MainComponent {
  todoService = inject(TodosService);
  EditingId:string | null = null;
  isAllTodoSelected = computed(()=>{
    return this.todoService.todosSig().every((todo)=> todo.isCompleted);
  });
  notodosClass = computed(()=>{
    return this.todoService.todosSig().length === 0;
  })

   visibleTodos  = computed(()=>{
      const todos = this.todoService.todosSig();
      const filter = this.todoService.filterSig();
      if(filter === filterEnum.active){
        return todos.filter((todo)=> !todo.isCompleted)
      }else if(filter === filterEnum.completed){
          return todos.filter((todo)=> todo.isCompleted)
      }else{
        return todos
      }
   })

   setEditingId(editingId:string | null):void
   {
    this.EditingId = editingId
   }

   toggleAllTodos(event:Event)
   {
    const target = event.target as HTMLInputElement;
    this.todoService.toggleAllTodos(target.checked);
   }
}

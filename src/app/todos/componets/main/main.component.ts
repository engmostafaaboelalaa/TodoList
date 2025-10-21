import { Component, computed, inject } from '@angular/core';
import { TodosComponent } from '../../todos.component';
import { TodosService } from '../../services/todos.service';
import { CommonModule } from '@angular/common';
import { filterEnum } from '../../types/filter.enum';

@Component({
  selector: 'app-main',
  imports: [CommonModule],
  templateUrl: './main.component.html',
  styleUrl: './main.component.css'
})
export class MainComponent {
  todoService = inject(TodosService);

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
}

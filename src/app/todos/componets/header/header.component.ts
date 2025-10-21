import { Component, inject } from '@angular/core';
import { TodosService } from '../../services/todos.service';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  TodoService = inject(TodosService)
  text:string = '';

  //this function to to get the text from the input
  changeText(event:Event):void{
    const e = event.target as HTMLInputElement;
    this.text = e.value
  }

  //this function to add todo to todosSig
  addTodo()
  {
    this.TodoService.AddTodo(this.text);
    this.text = "";
  }
}

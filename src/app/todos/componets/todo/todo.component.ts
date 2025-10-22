import { Component, ElementRef, EventEmitter, inject, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { TodoInterface } from '../../types/todo.interface';
import { CommonModule, NgClass } from '@angular/common';
import { TodosService } from '../../services/todos.service';

@Component({
  selector: 'app-todo',
  imports: [CommonModule],
  templateUrl: './todo.component.html',
  styleUrl: './todo.component.css'
})
export class TodoComponent implements OnInit , OnChanges{
  @Input({required:true}) todo!:TodoInterface;
  @Input({required:true}) isEditing!:boolean;
  @Output() setEditingId:EventEmitter<string|null> = new EventEmitter();
  editingText:string = '';
  todoService = inject(TodosService);
  @ViewChild('textInput') textInput!:ElementRef;


  ngOnInit(): void {
    this.editingText = this.todo.text;
  }
  ngOnChanges(changes: SimpleChanges): void {
    if(changes['isEditing'].currentValue){
      setTimeout(() => {
        this.textInput.nativeElement.focus();
      }, 0);
    }
  }

  changeText(event:Event){
    const value = (event.target  as HTMLInputElement).value;
    this.editingText = value
  }
   changeTodo()
   {

    this.todoService.changeTodoText(this.todo.id , this.editingText)
     this.setEditingId.emit();
   }

   setTodoInEditMode()
   {
    this.setEditingId.emit(this.todo.id);
   }

   removeTodo()
   {
     this.todoService.removeTodo(this.todo.id);
   }
   toggleTodo()
   {
     this.todoService.toggleTodo(this.todo.id);
   }
}

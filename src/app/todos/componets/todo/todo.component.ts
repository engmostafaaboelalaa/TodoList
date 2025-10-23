import { Component, ElementRef, EventEmitter, inject, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { TodoInterface } from '../../types/todo.interface';
import { CommonModule, NgClass } from '@angular/common';
import { TodosService } from '../../services/todos.service';
import { FirebaseService } from '../../services/firebase.service';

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
  todoFirbaseService = inject(FirebaseService);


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
   changeTodoText()
   {
     const dataToupdate = {text:this.editingText , isCompleted:this.todo.isCompleted};
     this.todoFirbaseService.UpdateTodo(this.todo.id , dataToupdate).subscribe({
      next:(res)=>{
        this.todoService.changeTodoText(this.todo.id , dataToupdate)
      },
      error:(err)=>{
        console.log(err);
      }
     })
      this.setEditingId.emit(null);
   }

   setTodoInEditMode()
   {
    this.setEditingId.emit(this.todo.id);
   }

   removeTodo()
   {
    this.todoFirbaseService.removeTodo(this.todo.id).subscribe({
      next:(res)=>{
        this.todoService.removeTodo(this.todo.id);
      },
      error:(err)=>{
        console.log(err);
      }
    })
   }
   toggleTodo()
   { 
    const dataToUpadate = {text:this.todo.text , isCompleted:!this.todo.isCompleted};
    this.todoFirbaseService.UpdateTodo(this.todo.id , dataToUpadate).subscribe({
      next:(res)=>{
        this.todoService.toggleTodo(this.todo.id);
      },
      error:(err)=>{
        console.log("Error Updating Data" , err)
      }
    })
   }
}

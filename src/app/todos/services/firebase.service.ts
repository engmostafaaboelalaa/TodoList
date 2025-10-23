import { inject, Injectable } from '@angular/core';
import { addDoc, collection, collectionData, deleteDoc, doc, Firestore, updateDoc } from '@angular/fire/firestore';
import { from, Observable } from 'rxjs';
import { TodoInterface } from '../types/todo.interface';

@Injectable({
  providedIn: 'root'
})
export class FirebaseService {
  fireStore = inject(Firestore)
  todosCollection = collection(this.fireStore , 'todos');

  //this function to get todos from fire base
  getTodosCollection():Observable<TodoInterface[]>
  {
    return collectionData(this.todosCollection , {
      idField:'id'
    }) as Observable<TodoInterface[]>;
  }

  //this function to add todo to fire base
  addTodo(text:string):Observable<string>
  {
    const todoToCreate = {text , isCompleted:false};
    const promise = addDoc(this.todosCollection , todoToCreate).then(
      (res)=>{
        return res.id
      }
    )
    return from(promise);
  }

  // this function to delete todo from firebase
  removeTodo(todoId:string):Observable<void>
  {
    const docRef = doc(this.fireStore  , 'todos/'  ,  todoId);
    const promise = deleteDoc(docRef);
    return from(promise);
  }

  //this function to upadate todo 
  UpdateTodo(todoId:string , dataToUpadet:{text:string , isCompleted:boolean}):Observable<void>
  {
     const docRef = doc(this.fireStore , 'todos/' , todoId);
     const promise = updateDoc(docRef  , dataToUpadet);
     return from(promise);
  }
}

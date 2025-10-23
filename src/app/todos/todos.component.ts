import { Component, inject, OnInit } from '@angular/core';
import { HeaderComponent } from './componets/header/header.component';
import { FooterComponent } from './componets/footer/footer.component';
import { MainComponent } from './componets/main/main.component';
import { FirebaseService } from './services/firebase.service';
import { TodosService } from './services/todos.service';

@Component({
  selector: 'app-todos',
  imports: [HeaderComponent , FooterComponent , MainComponent],
  templateUrl: './todos.component.html',
  styleUrl: './todos.component.css'
})
export class TodosComponent implements OnInit{
    todosFireBaseService = inject(FirebaseService);
    todosService = inject(TodosService);

    ngOnInit(): void {
      this.todosFireBaseService.getTodosCollection().subscribe({
        next:(res)=>{
          this.todosService.todosSig.set(res);
        }
      })
    }
}

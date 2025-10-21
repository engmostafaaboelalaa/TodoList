import { Component, inject } from '@angular/core';
import { TodosService } from '../../services/todos.service';
import { filterEnum } from '../../types/filter.enum';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-footer',
  imports: [NgClass],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {
     todoService = inject(TodosService);
     filterSig = this.todoService.filterSig;
     filterEnum = filterEnum;


     //this function to show todo status
     changeFilter(event:Event , filterName:filterEnum ){
      event.preventDefault();
      this.todoService.changeFilter(filterName);
     }
}

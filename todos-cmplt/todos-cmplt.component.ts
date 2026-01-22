import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { Itodo } from '../modules/todo';
import { TodosService } from 'src/app/service/todos.service';

@Component({
  selector: 'app-todos-cmplt',
  templateUrl: './todos-cmplt.component.html',
  styleUrls: ['./todos-cmplt.component.scss']
})
export class TodosCmpltComponent implements OnInit {

  constructor(
        private _todoservice : TodosService
    
  ) { }


  todoTrue$! : Observable<Itodo[]>
  ngOnInit(): void {
    this.todoTrue$ =this._todoservice.ComplitedTrue()
  }


}

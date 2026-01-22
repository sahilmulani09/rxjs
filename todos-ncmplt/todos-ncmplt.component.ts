import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { TodosService } from 'src/app/service/todos.service';
import { Itodo } from '../modules/todo';

@Component({
  selector: 'app-todos-ncmplt',
  templateUrl: './todos-ncmplt.component.html',
  styleUrls: ['./todos-ncmplt.component.scss']
})
export class TodosNCmpltComponent implements OnInit {

  constructor(
    private _service : TodosService
  ) { }
  todofalse$! : Observable<Itodo[]>

  ngOnInit(): void {
    this.todofalse$ = this._service.notcomplited();
  }

  
}

import { Component, OnInit } from '@angular/core';
import { Itodo } from '../modules/todo';
import { Observable } from 'rxjs';
import { TodosService } from 'src/app/service/todos.service';

@Component({
  selector: 'app-todos',
  templateUrl: './todos.component.html',
  styleUrls: ['./todos.component.scss']
})
export class TodosComponent implements OnInit {

  constructor(
    private _todoservice : TodosService
  ) { }

  

todosArrobj$ ! : Observable<Itodo[]>

ngOnInit(): void {
this.todosArrobj$ = this._todoservice.gettodos()
  }


}

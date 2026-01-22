import { Component, OnInit } from '@angular/core';
import { OfService } from 'src/app/service/of.service';

@Component({
  selector: 'app-homi',
  templateUrl: './homi.component.html',
  styleUrls: ['./homi.component.scss']
})
export class HomiComponent implements OnInit {

  constructor(private _OfService : OfService ) { }

 ngOnInit(): void {
 this._OfService.of$.subscribe(num=>{
  if(num % 2 === 0){
    console.log(num)
  }
 })
  }
}

   


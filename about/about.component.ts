import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs/internal/Subscription';
import { OfService } from 'src/app/service/of.service';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss']
})
export class AboutComponent implements OnInit , OnDestroy{
  

  constructor(
    private _OfService: OfService
  ) { }

sahil!: Subscription;
  ngOnInit(): void {
  this.sahil =  this._OfService.of$
    .subscribe({
      next: num =>{
       if (num * 2 )
        console.log(num)
      }
    })
  }
ngOnDestroy(): void {
  this.sahil.unsubscribe()
}
}

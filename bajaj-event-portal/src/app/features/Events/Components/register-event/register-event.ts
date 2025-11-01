import { Component, inject } from '@angular/core';
import { EventRegistration } from '../../models/event-registration';
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { EventApi } from '../../services/event-api';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-register-event',
  imports: [ReactiveFormsModule, FormsModule],
  templateUrl: './register-event.html',
  styleUrl: './register-event.css',
})
export class RegisterEvent {
  protected title:string = "Register-new-event";
  protected registerEvent:EventRegistration = new EventRegistration();
  private _registerAPI = inject(EventApi);
  private _router = inject(Router);
  private _EventApiServiceSubscription:Subscription;
  


  protected OneventSubmit():void{
    // this.registerEvent.eventForm.value;
    this._EventApiServiceSubscription = this._registerAPI.scheduleEvent(this.registerEvent.eventForm.value).subscribe({
      next: data =>{
        if (data.acknowledged  === true) {
          this._router.navigate(['events']);
        }
      }
    })
  }
  ngOnDestroy():void{
    if(this._EventApiServiceSubscription){
      this._EventApiServiceSubscription.unsubscribe();
    }
  }
}



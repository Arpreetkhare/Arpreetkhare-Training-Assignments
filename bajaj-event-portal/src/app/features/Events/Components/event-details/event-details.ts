import { Component , inject, OnDestroy, OnInit,} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';
import { EventApi } from '../../services/event-api';
import { Event } from '../../models/events';

@Component({
  selector: 'bajaj-event-details',
  standalone: true,
  imports: [],
  templateUrl: './event-details.html',
  styleUrl: './event-details.css'
})
export class EventDetails implements OnInit , OnDestroy {

  private _activatedRoute = inject(ActivatedRoute);
  private _eventsApi = inject(EventApi);
  private _EventApiSubscription:Subscription;

 
  ngOnInit(): void {
    let eventId = this._activatedRoute.snapshot.params['id'];

    ///optional
      this._activatedRoute.data.subscribe({
        next : data =>{
        console.log(data);
      },
      })
    ///imp!!
    this._eventsApi.getEventDetail(eventId).subscribe({
      next:
        data =>{
          this.event = data;
        }
      ,
      error : err=>{
        console.log(err);
      }
      
    })
  }
  protected title : string = "Details of - ";
  
  protected  event:Event;
  // @Input()  eventId:number;


   ngOnDestroy(): void {

  }







  // @Input()  subtitle = "Events are bellow!";
  // @Output() sendConfirmationMessage:EventEmitter<string> = new EventEmitter<string>();
  // ///this will fire event to sending a data to parent!!
  // protected onEventProcessEmit():void{
  //   this.sendConfirmationMessage.emit("event has be fire succesfully!!")
  // }
}

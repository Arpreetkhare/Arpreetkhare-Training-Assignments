import { Component , inject  } from '@angular/core';
import { Event } from '../../models/events';
import { EventDetails } from '../event-details/event-details';
import { SafeResourceUrl } from '@angular/platform-browser';
import {CommonModule} from "@angular/common";
import { DateGlobalizationPipe } from '../../../../shared/pipes/date-globalization-pipe';
import { LowerTrunkPipe } from '../../../../shared/pipes/lower-trunk-pipe';
import { FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';
import { EventApi } from '../../services/event-api'; 
import { Subscription } from 'rxjs';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'bajaj-events-list',
  standalone: true,   
  // imports: [EventDetails , CommonModule , DateGlobalizationPipe , LowerTrunkPipe , FormsModule ,NgxPaginationModule , ],
  imports: [CommonModule , FormsModule, NgxPaginationModule, RouterLink],

  templateUrl: './events-list.html',
  styleUrl: './events-list.css'
})
export class EventsList {
  _eventServiceSubscription: Subscription;

  private eventApi = inject(EventApi);
  protected events : Event[] ;
  protected role:string|null;
  // protected selectedEvent : Event;

  
  // protected selectedEventId:number

  ngOnInit() : void{
    this.role = localStorage.getItem("role");
    if(this.role ==="Employee"){
      this.clms = this.clms.filter(col => col!=="Cancel-event");
    }
    this._eventServiceSubscription = this.eventApi.getAllEvent().subscribe({

     
      next:eventData => {
        console.log(eventData);
        this.events = eventData;
        this.filteredEvents = [...this.events]
      },

      error: err =>{
        console.log(err);
      }
    });
    
  }
  

  ///selection of event;
  
  // protected onEventSelection(id:number):void
  // {
  //   this.selectedEventId = id;
  //   console.log(event);
  // }  
  

  
  protected title:string = "bajaj finserv is a title";
  protected subTitle:string = "published by bajaj finserv hr!";
  protected clms:string[] = ["Event Code" , "Event Name" , "Start Date" , "Fess" ,"More-detail" , "Cancel-event"];

  protected childMessage:string;

  protected handleChildMsg(str : string):void{
    this.childMessage = str;
  }

  
  

 
  protected childSubtitle:string = "details of selected event!";





  //Search Bar......     
  protected searchChars:string = "";
  protected filteredEvents:Event[];

  protected searchEvents(): void {

    // const newTerm = value;
    // const wasEmpty = this.searchChars;
    // const isNowEmpty = newTerm;
    
    
    this.pageNumber = 1;

    const query = this.searchChars.toLowerCase();


    if (!query || query == '') {
      console.log(query);
       this.filteredEvents = [...this.events];
      this.pageNumber = this.previousPage;
      this.previousPageStored = false;
    } 

    if (query && !this.previousPageStored) {
      this.previousPage = this.pageNumber;
      this.previousPageStored = true;
    }
    
    
    
    else {
      
      this.filteredEvents = this.events.filter(event => event.eventName.toLocaleLowerCase().includes(query));
      console.log(this.filteredEvents);
      this.previousPage = 1;
    }

    this.adjustPagination();


  }
  private previousPageStored: boolean = false;

  ///Pagination....
  protected previousPage: number = 1;
  protected pageNumber:number = 1;
  protected pageSize:number = 2;


  private adjustPagination(): void {
    const totalPages = Math.ceil(this.filteredEvents.length / this.pageSize);
    
    // If current page is beyond available pages, go to last page
    if (this.pageNumber > totalPages && totalPages > 0) {
      this.pageNumber = totalPages;
    }
    
    // If no results found, ensure we're on page 1
    if (totalPages === 0) {
      this.pageNumber = 1;
    }
  }


  protected OnArrowSorting(){

  }


  ngOnDestroy():void {
    if(this._eventServiceSubscription){
      this._eventServiceSubscription.unsubscribe();
    }
  }
    
}
  


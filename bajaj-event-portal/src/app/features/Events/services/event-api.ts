import { inject, Injectable } from '@angular/core';
import { Event } from '../models/events';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CudResponse } from '../../../shared/models/cud-response';

@Injectable({
  providedIn: 'root'
})

export class EventApi {

  
  private url: string = "http://localhost:9091/api";
  private _httpClient = inject(HttpClient);

  public getAllEvent(): Observable<Event[]> {
    return this._httpClient.get<Event[]>(`${this.url}/events`);
  }

  public getEventDetail(eventId:number): Observable<Event> {
    return this._httpClient.get<Event>(`${this.url}/events/${eventId}`);
  }

  public scheduleEvent(event:Event):Observable<CudResponse>{
    return this._httpClient.post<CudResponse>(`${this.url}/events`,event)
  }

}


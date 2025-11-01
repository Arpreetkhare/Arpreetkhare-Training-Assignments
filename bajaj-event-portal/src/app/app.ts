import { Component, signal } from '@angular/core';
import { EventsList } from "./features/Events/Components/events-list/events-list";
import { EmployeeList } from "./features/Employee/components/employee-list/employee-list";
import { Nav } from "./shared/components/nav/nav";
import { Footer } from "./shared/components/footer/footer";
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [ Nav, Footer,RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('bajaj-event-portal');
}

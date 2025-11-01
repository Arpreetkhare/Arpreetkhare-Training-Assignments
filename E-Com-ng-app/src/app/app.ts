import { Component, signal } from '@angular/core';
import { Banner } from "./shared/components/banner/banner";
import { Footer } from "./shared/components/footer/footer";
import { Nav } from "./shared/components/nav/nav";
import { SideBar } from "./shared/components/side-bar/side-bar";
import { SlideBar } from "./shared/components/slide-bar/slide-bar";
import { ProductsList } from "./features/products/components/products-list/products-list";
import { routes } from './app.routes';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'bajaj-root',
  imports: [RouterOutlet, Nav , Footer , SideBar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  
  protected readonly title = signal('E-Com-ng-app');
}

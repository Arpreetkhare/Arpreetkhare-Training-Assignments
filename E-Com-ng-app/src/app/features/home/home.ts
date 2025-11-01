import { Component } from '@angular/core';
import { Banner } from "../../shared/components/banner/banner";
import { SlideBar } from "../../shared/components/slide-bar/slide-bar";

@Component({
  selector: 'bajaj-home',
  imports: [Banner, SlideBar],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

}

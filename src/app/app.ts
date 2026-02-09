import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Visitpage2 } from "./visitpage2/visitpage2";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, Visitpage2],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {  // Changed from 'App' to 'AppComponent'
  showOtherServices: boolean = false;

  toggleOtherServices() {
    this.showOtherServices = !this.showOtherServices;
  }
}
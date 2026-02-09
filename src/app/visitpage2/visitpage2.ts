import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-visitpage2',
  standalone: true,
  imports: [CommonModule, FormsModule],  // Add this line with imports array
  templateUrl: './visitpage2.html',
  styleUrls: ['./visitpage2.css']
})
export class Visitpage2 {
  showOtherServices: boolean = false;
  selectedService: string = '';

  toggleOtherServices() {
    this.showOtherServices = !this.showOtherServices;
    console.log('Showing other services:', this.showOtherServices);
  }
}
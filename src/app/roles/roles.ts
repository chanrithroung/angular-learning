import { CommonModule, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-roles',
  imports: [FormsModule, CommonModule],
  templateUrl: './roles.html',
  styleUrl: './roles.css',
})
export class Roles {
  fristName: string = "Angular Tutorial";
  angularVersion: string = "Version 18";
  version: number  = 18;
  isActive: boolean = true;
  currentDate : Date = new Date();
  btnShowMessage: string = "Button show message";
  btnShowDynamicMessage: string = "Button Show dynamic message";


  inputType: string = "file"

  selectedOption: string = '';

  showStaicMessage(): void {
    alert('Event handler in angular');
  }

  showDynamicMessage(message: string): void {
    alert(message)
  }

  

  buttunStyle:string = 'px-2 py-3 border bg-gray-300';

  getKhmerTime(): string {
    return this.currentDate.toLocaleString('en-US', {
        timeZone: 'Asia/Phnom_Penh',
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
    });
  }
}

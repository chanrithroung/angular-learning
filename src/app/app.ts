import { Component, signal } from '@angular/core';
import { Roles } from './roles/roles';
import { Designation } from './designation/designation';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, TextAlignEnd } from 'lucide-angular';
import { ɵEmptyOutletComponent } from "@angular/router";


type viewMode = 'role' | 'design';

@Component({
  selector: 'app-root',
  imports: [CommonModule, Roles, Designation, LucideAngularModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
}) export class App {
  // toggleDesignAndRoleList: boolean = false;
  // buttonToggleDesignAndRoleList (btnName: string): void {
  //   this.toggleDesignAndRoleList = btnName === "list";
  // }

  // improved code
  viewMode = signal<viewMode>('role');
  setView(mode: viewMode) {
    this.viewMode.set(mode);
  }
}

import { Component } from '@angular/core';
import { FormComponent } from "../form/form";
import { TableComponent } from "../table/table";

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [ FormComponent, TableComponent],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {

  saveUser: { name: string; email: string }[] = [];
  displayUser: { name: string; email: string } | null = null;

  addUser(user: { name: string; email: string }) {
    this.saveUser.push(user);
    this.displayUser = null;
  }

  updateRow(user: { name: string; email: string }) {
    this.displayUser = user;
  }
}
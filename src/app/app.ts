import { Component } from '@angular/core';
import { Header } from './header/header';
import { EmployeeForm } from './employee-form/employee-form';
import { EmployeeTable } from './employee-table/employee-table';

@Component({
  selector: 'app-root',
  imports: [Header, EmployeeForm, EmployeeTable],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
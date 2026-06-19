import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { PersonalDetails } from '../personal-details/personal-details';
import { ContactDetails } from '../contact-details/contact-details';
import { JobDetails } from '../job-details/job-details';
import { HttpClient } from '@angular/common/http';



@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    PersonalDetails,
    ContactDetails,
    JobDetails
  ],
  templateUrl: './employee-form.html',
  styleUrl: './employee-form.css'
})
export class EmployeeForm {
  constructor(private http: HttpClient) {}
  name = "";
  email = "";
  phone = "";
  department = "";
  salary = "";

  employees: any[] = [];

  submitData() {

  if (!this.email.includes('@')) {
    alert("Please enter a valid email address.");
    return;
  }

  if (!/^[0-9]{10}$/.test(this.phone)) {
    alert("Please enter a valid 10-digit phone number.");
    return;
  }

  if (this.department === "") {
    alert("Please select a department.");
    return;
  }

  const employee = {
    name: this.name,
    email: this.email,
    phone: this.phone,
    department: this.department,
    salary: this.salary
  };

  this.http.post(
    'http://localhost:3000/employee',
    employee
  ).subscribe(response => {
    console.log(response);
    alert("Employee registered successfully!");
  });

  this.employees.push(employee);

  this.name = "";
  this.email = "";
  this.phone = "";
  this.department = "";
  this.salary = "";
}
}
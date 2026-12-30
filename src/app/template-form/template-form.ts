import { Component } from '@angular/core';
import { Employee, EmployeeFormData, emptyEmployeeForm } from '../models/employee.model';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-template-form',
  standalone: false,
  styleUrl: './template-form.css',
  templateUrl: './template-form.html',
})
export class TemplateForm {
  employee: EmployeeFormData = emptyEmployeeForm();
  employees: Employee[] = [];
  departments = ['IT', 'HR', 'Finance', 'Operations']
  submitted = false;
  nextId = 1;

  emailMismatch(): boolean{
    return this.employee.email !== this.employee.confirmEmail;
  }

  save(form:NgForm):void{
    this.submitted = true;

    if(form.invalid || this.emailMismatch()){
      form.control.markAllAsTouched();
      return;
    }

     this.employees.push({
      id: this.nextId++,
      fullName: this.employee.fullName,
      email: this.employee.email,
      age: this.employee.age,
      department: this.employee.department
    });
    alert('Employee registered - template driven!');
    this.clear(form);
  }

  clear(form:NgForm) : void{
    this.employee = emptyEmployeeForm();
    form.resetForm(this.employee);
    this.submitted = false;
  }

}

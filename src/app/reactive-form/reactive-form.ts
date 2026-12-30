import { Component } from '@angular/core';
import { AbstractControl, FormBuilder, ValidationErrors, Validators } from '@angular/forms';
import { Employee } from '../models/employee.model';

function emailsMatch(group: AbstractControl): ValidationErrors | null {
  const a = group.get('email')?.value;
  const b = group.get('confirmEmail')?.value;
  return a === b ? null : {emailsMismatch:true};
}

@Component({
  selector: 'app-reactive-form',
  standalone: false,
  styleUrl: './reactive-form.css',
  templateUrl: './reactive-form.html',
})

export class ReactiveForm {

  submitted = false;
  employees: Employee[] = [];
  departments = ['IT', 'HR', 'Finance', 'Operations'];
  nextId=1;

  employeeForm;

   constructor(private fb: FormBuilder) {
    this.employeeForm = this.fb.nonNullable.group({
      fullName: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      confirmEmail: ['', [Validators.required, Validators.email]],
      age: [18, [Validators.required, Validators.min(18)]],
      department: ['', Validators.required],
      acceptTerms: [false, Validators.requiredTrue]
    }, { validators: emailsMatch });
  }

  get f() { return this.employeeForm.controls}

  showError(name: keyof typeof this.employeeForm.controls): boolean{
    const control = this.employeeForm.controls[name];
    return control.invalid && (control.touched || this.submitted);
  }

  clear(): void {
    this.employeeForm.reset(); // nonNullable restores initial values
    this.submitted = false;
  }

  fillSample(): void {
    this.employeeForm.setValue({
      fullName: 'Alex Morgan', email: 'alex@example.com',
      confirmEmail: 'alex@example.com', age: 25,
      department: 'IT', acceptTerms: true
    });
  }

  updateNameOnly(): void {
    this.employeeForm.patchValue({ fullName: 'Sam Taylor' });
  }

   save(): void {
    this.submitted = true;
    if (this.employeeForm.invalid) {
      this.employeeForm.markAllAsTouched();
      return;
    }
    const data = this.employeeForm.getRawValue();
    this.employees.push({
      id: this.nextId++, fullName: data.fullName,
      email: data.email, age: data.age,
      department: data.department
    });
    alert('Employee registered (reactive)!');
    this.clear();
  }

}

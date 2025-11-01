import { Component, inject } from '@angular/core';
import { EmployeeApi } from '../../services/employee-api';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { EmployeeRegistration } from '../../models/employee-registration';
import { FormBuilder, FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-register-employee',
  standalone: true, 
  imports: [ReactiveFormsModule , FormsModule],
  templateUrl: './register-employee.html',
  styleUrl: './register-employee.css',
})
export class RegisterEmployee {
  protected title:string = "Registered Employee";
  private _empService = inject(EmployeeApi);
  private _router = inject(Router);
  private _EmpApiServiceSubscription:Subscription;
 
  private _fb = inject(FormBuilder);
  protected registerEmp: EmployeeRegistration = new EmployeeRegistration(this._fb);

  
  protected OneventSubmit():void{
    // this.registerEvent.eventForm.value;
    if(this.registerEmp.empForm.invalid) return;
    this._EmpApiServiceSubscription = this._empService.registerEmp(this.registerEmp.empForm.value).subscribe({
      next: data =>{
        if (data.acknowledged  === true) {
          this._router.navigate(['employees']);
        }
      }
    })

  }
  
  ngOnDestroy():void{
    if(this._EmpApiServiceSubscription){
      this._EmpApiServiceSubscription.unsubscribe();
    }
  }

   

}

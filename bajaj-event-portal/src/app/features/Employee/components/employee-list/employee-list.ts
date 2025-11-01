import { Component, inject } from '@angular/core';
import { Employee } from '../../models/employee';
import { EmployeeDetails } from '../employee-details/employee-details';
import { DateGlobalizationPipe } from '../../../../shared/pipes/date-globalization-pipe';
import { FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';
import { EmployeeApi } from '../../services/employee-api';
import { Subscription } from 'rxjs';


@Component({
  selector: 'bajaj-employee-list',
  imports: [EmployeeDetails ,FormsModule, NgxPaginationModule],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css'
})


export class EmployeeList {


  
  protected selectEmp:Employee;
  protected selectEmpId:number;

  private employees= inject(EmployeeApi);


  _EmployeeServiceSub:Subscription;

  protected emps:Employee[];

  protected searchChars:string = "";
  protected filteredEmployee:Employee[];
  
  ngOnInit():void{
    this._EmployeeServiceSub = this.employees.getEmployees().subscribe({
      next:employeeData => {
        console.log(employeeData);
        this.emps = employeeData;
        this.filteredEmployee = [...this.emps]
      },
      error:err=>{
        console.log(err);
      }
    })
  }

  protected onSelectEmployee(id:number):void{
    this.selectEmpId = id;
    
  }

  protected childMessage:string;

  protected handleChildMsgForEmp(str : string):void{
    this.childMessage = str;
  }



   protected childSubtitle:string = "details of selected event!";
   protected clms:string[] = ["Name" , "City" , "Email" , "ContactNumber" ];


    


    
    protected searchEmployee(): void {
    if (!this.searchChars || this.searchChars == '') {
      console.log(this.searchChars);
      this.filteredEmployee = this.emps;
    } else {
      this.filteredEmployee = this.emps.filter(emp => emp.employeeName.toLocaleLowerCase().includes(this.searchChars.toLocaleLowerCase()));
      console.log(this.filteredEmployee);
    }
  }

  ///pagination...
  protected pageNumberEMP:number = 1;
  protected pageSizeEMP:number = 2;


  ngOnDestroy():void {
    if(this._EmployeeServiceSub){
      this._EmployeeServiceSub.unsubscribe();
    }
  }
}


import { Component, Input , Output , EventEmitter } from '@angular/core';
import { Employee } from '../../../../../../../scrap/src/app/models/employee';

@Component({
  selector: 'bajaj-employee-details',
  imports: [],
  templateUrl: './employee-details.html',
  styleUrl: './employee-details.css'
})
export class EmployeeDetails {
  @Input() employee:Employee;
  @Input() subTitle:string = "details are bellow!!";

  @Output() sendConfirmationMessageForEmp:EventEmitter<string> = new EventEmitter<string>();
  ///this will fire event to sending a data to parent!!
  protected onEventProcessEmit():void{
    this.sendConfirmationMessageForEmp.emit(`events for ${this.employee.employeeName} has be fire succesfully!!`)
  }
}

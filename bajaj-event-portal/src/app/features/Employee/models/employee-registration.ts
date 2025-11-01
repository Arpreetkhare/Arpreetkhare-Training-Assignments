import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { NumberValidator } from "../../../shared/Utils/custom-validation";

export class EmployeeRegistration {
  empForm: FormGroup;

  constructor(fb: FormBuilder) {
    this.empForm = fb.group({
      employeeId: [0], // optional if auto-generated
      employeeName: ["", [Validators.required, Validators.minLength(3), Validators.maxLength(20)]],
      address: ["", [Validators.required, Validators.minLength(5)]],
      city: ["", Validators.required],
      zipcode: [null, [Validators.required, NumberValidator]],
      phone: ["", [Validators.required, Validators.minLength(10),
        Validators.maxLength(10), NumberValidator]],
      email: ["", [Validators.required, Validators.email]],
      skillSets: ["", Validators.required],
      country: ["", Validators.required],
      joiningDate: ["", Validators.required],
      avatar: [""]
    });
  }
}

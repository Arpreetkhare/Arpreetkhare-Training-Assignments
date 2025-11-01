import { Component  , inject} from '@angular/core';
import { SecurityApi } from '../../service/security-api';
import { Subscription } from 'rxjs';
import { ActivatedRoute, Route, Router } from '@angular/router';
import { AuthRequest } from '../../models/auth-request';
import { AuthResponse } from '../../models/auth-response';
import { routes } from '../../../../app.routes';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'bajaj-register-user',
  imports: [FormsModule],
  templateUrl: './register-user.html',
  styleUrl: './register-user.css',
})
export class RegisterUser {
  private _userService = inject(SecurityApi);
  _registerSubscription : Subscription;
  protected authreq :AuthRequest= new AuthRequest();
  protected authres:AuthResponse;
  private _activatedRoute = inject(ActivatedRoute);
  private _router = inject(Router);
  private _returnUrl:string;
  

  ngOnItit():void{
    this._returnUrl = this._activatedRoute.snapshot.queryParams['returnUrl'];
  }

  protected OnSubmit():void{
    this._userService.registerUser(this.authreq).subscribe({
      next: data=>{
        console.log(data);
        if(data.token){
          if(this._returnUrl){
            this._router.navigate([this._returnUrl]);
          }
          else{
              this._router.navigate(['']);
          }
        }

        
      }
    })
  }
}

import { Component, inject } from '@angular/core';
import { LoginReq } from '../../models/login-req';
import { AuthResponse } from '../../models/auth-response';
import { SecurityApi } from '../../service/security-api';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'bajaj-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  protected user:LoginReq = new LoginReq();
  protected authResponse:AuthResponse;
  private _securityService = inject(SecurityApi);
  private _router = inject(Router);
  private _activatedRoute = inject(ActivatedRoute);
  protected authErrorMessage:string
  private _returnUrl:string;

  ngOnInit():void{

    this._returnUrl = this._activatedRoute.snapshot.queryParams['returnUrl'];
  }

  protected OnCredsSubmit():void{
    this._securityService.authentication(this.user).subscribe({
      next: response=>{
        if(response.token){
            if(this._returnUrl){
              this._router.navigate([this._returnUrl])
            }
            else{
              this._router.navigate(['']);
            }
        }
       
      }
    })
    
    
  }

  

}

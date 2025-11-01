import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router , ActivatedRoute } from '@angular/router';

import { AuthReq} from '../../models/auth-req';
import { AuthRes } from '../../models/auth-res';

import { SecurityApi } from '../../services/security-api';
import { CommonModule } from '@angular/common';
import { routes } from '../../../../app.routes';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  protected user:AuthReq = new AuthReq();
  protected authResponse:AuthRes;
  private _securityService = inject(SecurityApi);
  private _router = inject(Router);
  private _activatedRoute = inject(ActivatedRoute);
  protected authErrorMessage:string
  private _returnUrl:string;

  ngOnInit():void{

    this._returnUrl = this._activatedRoute.snapshot.queryParams['returnUrl'];
  }

  protected OnCredsSubmit():void{
    this._securityService.authenticateCredentials(this.user).subscribe({
      next: response=>{
        if(response.token){
            if(this._returnUrl){
              this._router.navigate([this._returnUrl])
            }
            else{
              this._router.navigate(['']);
            }
        }
        else{
          this.authErrorMessage = response.message;
        }

        setTimeout(
          () => {
            this.authErrorMessage = '';
          },5000
        )
       
      }
    })
    
    
  }

  

}

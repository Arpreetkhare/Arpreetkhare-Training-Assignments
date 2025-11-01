import { Component, inject } from '@angular/core';
import { RouterModule , Router } from '@angular/router';
import { SecurityApi } from '../../../features/security/services/security-api';

@Component({
  selector: 'app-nav',
  imports: [RouterModule],
  templateUrl: './nav.html',
  styleUrl: './nav.css',
})
export class Nav {
  private _scurityService = inject(SecurityApi);
  private _router = inject(Router);
  protected isLoggedIn:boolean = false;
  protected role:string|null;

  ngOnInit():void{
    this._router.events.subscribe({
      next: value =>{
        if(this._scurityService.getToken()!==null){
          this.role = this._scurityService.getRole();
          this.isLoggedIn = true;
          
        }
        else{
          this.isLoggedIn = false;
        }
      }
    })
  }
  logout():void{
    this.isLoggedIn = false;
    this._scurityService.logOut();
  }
}

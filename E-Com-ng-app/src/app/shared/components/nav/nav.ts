import { Component, inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { SecurityApi } from '../../../features/security/service/security-api';
import { Cart } from '../../../features/carts/models/cart';
import { CartApi } from '../../../features/carts/services/cart-api';
import { Subscription } from 'rxjs';

@Component({
  selector: 'bajaj-nav',
  imports: [RouterModule],
  standalone: true,
  templateUrl: './nav.html',
  styleUrls: ['./nav.css']
})
export class Nav {
  toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const backdrop = document.querySelector('.sidebar-backdrop');

    sidebar?.classList.toggle('open');
    backdrop?.classList.toggle('show');
  }
  protected cartLength: number;
  private sub?: Subscription;
  private _scurityService = inject(SecurityApi);
  private _router = inject(Router);
  protected isLoggedIn:boolean = false;
  protected role:string|null;
  private carts = inject(CartApi);

  ngOnInit():void{

    this._router.events.subscribe({
      next: value =>{
        if(this._scurityService.getToken()!==null){
          this.role = this._scurityService.getRole();
          this.isLoggedIn = true;
          // this.getUserCartLength();
          
        }
        else{
          this.isLoggedIn = false;
        }
      }
    })

    this.carts.getUserCart().subscribe({ error: e => console.error(e) });

    // 🔹 Subscribe to live cart count (shared between all components)
    this.sub = this.carts.cartCount$.subscribe(count => {
      this.cartLength = count;
    });
  }

  // getUserCartLength():void{
  //   this.sub = this.carts.cartCount$.subscribe(count => {
  //     this.cartLength = count;
  //   });
  //   this.carts.getUserCart().subscribe({
  //     next: data=>{
  //       this.cartLength = data.cart.items.length;
  //     }
      
  //   })
  // }
  logout():void{
    this.isLoggedIn = false;
    this._scurityService.logOut();
  }
}



  


 

  // getUserCartLength():void{
  //   this.carts.getUserCart().subscribe({
  //     next: data=>{
  //       this.cartLength = data.cart.items.length;
  //     }
      
  //   })
  // }
  

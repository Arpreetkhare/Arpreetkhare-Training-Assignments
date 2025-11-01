import { Component, inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { Cart } from '../../../features/carts/models/cart';
import { CartApi } from '../../../features/carts/services/cart-api';
import { Subscription } from 'rxjs';
import { SecurityApi } from '../../../features/security/service/security-api';

@Component({
  selector: 'bajaj-side-bar',
  templateUrl: './side-bar.html',
  styleUrls: ['./side-bar.css'],
  standalone: true,
  imports: [RouterModule],
})
export class SideBar {

  
  protected cartLength: number;
  private sub?: Subscription;
  private _cartService = inject(CartApi);

  
  private _scurityService = inject(SecurityApi);
  private _router = inject(Router);
  protected isLoggedIn:boolean = false;
  protected role:string|null;
  


  ngOnInit(): void {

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
    // load initial cart from server (this will also push into BehaviorSubject)
    this._cartService.getUserCart().subscribe({ error: (e) => console.error(e) });

    // subscribe to full cart (for listing)
    this.sub = this._cartService.cartCount$.subscribe(count => {
      this.cartLength = count;
    });

    // optional: if you only want the count, subscribe cartCount$ instead:
    // this.sub = this.carts.cartCount$.subscribe(len => this.cartLength = len);
    // but here we use both: cart$ for list and cartCount$ for badge
    this._cartService.cartCount$.subscribe(len => this.cartLength = len);
  }

  // getUserCartLength():void{
  //   this.carts.getUserCart().subscribe({
  //     next: data=>{
  //       this.cartLength = data.cart.items.length;
  //     }
      
  //   })
  // }
  cart?: Cart;
  toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const backdrop = document.querySelector('.sidebar-backdrop');

    sidebar?.classList.toggle('open');
    backdrop?.classList.toggle('show');
  }

  logout():void{
    this.isLoggedIn = false;
    this._scurityService.logOut();
  }
}

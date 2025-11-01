import { Component, inject } from '@angular/core';
import { CategoryApi } from '../../services/category-api';
import { Subscription } from 'rxjs';
import { Category } from '../../models/category';
import { NgxPaginationModule } from 'ngx-pagination';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CategoryResponse } from '../../models/category-response';
import { Router } from '@angular/router';

@Component({
  selector: 'bajaj-categories-list',
  imports: [NgxPaginationModule , CommonModule , FormsModule],
  templateUrl: './categories-list.html',
  styleUrl: './categories-list.css',
})
export class CategoriesList {
  _categoryServiceSubscription: Subscription;
  private _CategoryService = inject(CategoryApi);
  protected categoriesRes:CategoryResponse;
  protected selectedID:string;
  private _router = inject(Router);

  ngOnInit():void{
    this._categoryServiceSubscription = this._CategoryService.getAllCategories().subscribe({
      next: data=>{
        this.categoriesRes = data;
        this.filteredCategories = this.categoriesRes.categories;
      },
      error: err =>{
        console.log(err);
      }
    })
  }

  protected OnCategorySelection(name:string){
    this.selectedID = name;
    this._router.navigate(['/category', name, 'products']);
  }

  protected previousPage: number = 1;
  protected pageNumber:number = 1;
  protected pageSize:number = 6;

  protected clms: string[] = [
    "Name",
    "Slug",
    "Parent Category",
    "Image",
    "Created At",
    "Updated At"
  ];


  ///Search bar
  protected searchChars:string = "";
  protected filteredCategories:Category[];

  protected searchCategory(): void {
    
    this.pageNumber = 1;
    
    const query = this.searchChars.toLowerCase();

    if (!query || query == '') {
      console.log(query);
       this.filteredCategories = [...this.categoriesRes.categories];
      this.pageNumber = this.previousPage;
      
    } 

    else {
      
      this.filteredCategories = this.categoriesRes.categories.filter(cat => cat.name.toLocaleLowerCase().includes(query));
      this.previousPage = 1;
    }

  }

  

  ngOnDestroy(): void{

  }


}

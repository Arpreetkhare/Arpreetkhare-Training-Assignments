import { Routes } from "@angular/router";
import { ProductsList } from "./features/products/components/products-list/products-list";
import { App } from "./app";
import { Home } from "./features/home/home";
import { CategoriesList } from "./features/categories/components/categories-list/categories-list";
import { RegisterUser } from "./features/security/component/register-user/register-user";
import { Login } from "./features/security/component/login/login";
import { authGuard } from "./core/gaurds/auth-gaurd-guard";
import { CategoriesDetail } from "./features/categories/components/categories-detail/categories-detail";
import { CartList } from "./features/carts/components/cart-list/cart-list";
import { OrderList } from "./features/orders/components/order-list/order-list";
import { CreateOrder } from "./features/orders/components/create-order/create-order";
export const routes:Routes=[
    {
        path:"",
        component:Home,
        title:"Home-Page"
    },

    {
        path:"user/register",
        component:RegisterUser,
        title:"user-registration-page"
    }
    ,

    {
        path:"user/login",
        component:Login,
        title:"Login-page"
    }


    ,

    {
        path:"products",
        component:ProductsList,
        title:"Products-Page",
        canActivate:[authGuard]
    },

    {
        path:"carts",
        component:CartList,
        title:"Cart-Page",
        canActivate:[authGuard]
    },

    {
        path:"orders",
        component:OrderList,
        title:"User-order-Page",
        canActivate:[authGuard]
    }

    ,

    {
        path:"create-order",
        component:CreateOrder,
        title:"order-Page",
        canActivate:[authGuard]

    }
    ,

    {
        path:"categories",
        component:CategoriesList,
        title:"product-categories",
        canActivate:[authGuard]
    },

    { 
        path: 'category/:id/products',
        component: CategoriesDetail,
        title:"selected-categories",
        canActivate:[authGuard]

    },


    {
        path:"product/:id",
        loadComponent: () =>import  ("./features/products/components/products-detail/products-detail").then(
            (pd => pd.ProductsDetail)
        ),
        title:"product-detail",
        canActivate:[authGuard]
    }

    


];
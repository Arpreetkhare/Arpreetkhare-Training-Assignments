import { Routes } from "@angular/router";
import { EpHome } from "./features/home/ep-home/ep-home";
import { EmployeeList } from "./features/Employee/components/employee-list/employee-list";
import { EventsList } from "./features/Events/Components/events-list/events-list";
import { EventDetails } from "./features/Events/Components/event-details/event-details";
import { ResourceLoader } from "@angular/compiler";
import { ResourceNotFound } from "./shared/components/resource-not-found/resource-not-found";
import { Login } from "./features/security/components/login/login";
import { authGuard } from "./core/gaurds/auth-guard";
import { ForbiddenAccess } from "./shared/components/forbidden-access/forbidden-access";
import { eventRoutes } from "./features/Events/events-routes";
import { securityRoutes } from "./features/security/security-routes";
import { RegisterEmployee } from "./features/Employee/components/register-employee/register-employee";
import { Title } from "@angular/platform-browser";


export const routes:Routes=[
    {
        path:"",
        component:EpHome,
        title:"Home-Page"
    },

    {
        path:"Home",
        component:EpHome,
        title:"Home-Page"
    },



    ///children routes...
    
    {
        path:"auth",
        children:[...securityRoutes],
    } ,
    
    {
        path:"events",
        children: [...eventRoutes]
    },

    {
        path:"employee/register",
        component:RegisterEmployee,
        title:"Employee-Register-page"
    }

    ,

    {
        path:"employees",
        component:EmployeeList,
        title:"Employee-Page"
    },

     

    {
        path:"forbidden-access",
        component:ForbiddenAccess,
        title:"Employee-forbidden-access"
    } , 

    








    {
        path:"**",
        component:ResourceNotFound,
        title:"Not-Found - 404"
    },




];
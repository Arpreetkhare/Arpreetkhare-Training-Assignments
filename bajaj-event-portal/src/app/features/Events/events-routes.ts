import { Route, Routes } from "@angular/router";
import { EventsList } from "./Components/events-list/events-list";
import { authGuard } from "../../core/gaurds/auth-guard";


export const eventRoutes:Routes = [

        {
            path:"",
            component:EventsList,
            title:"Event-Page",
            canActivate:[authGuard]
        },
        {
            path:"register",
            loadComponent:() => import("./Components/register-event/register-event").then(
                (ri => ri.RegisterEvent)
    
            ),
            title:"Register-event"
        },

        {
        path:":id",
        loadComponent:() => import("./Components/event-details/event-details").then(
            (ed => ed.EventDetails)

        ),
        canActivate:[authGuard],

        title:"Event-detail",
        data: { companyName: 'Bajaj interprice', role: 'Employee role' },
    },
]
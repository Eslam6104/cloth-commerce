import { Routes } from '@angular/router';
import { Home as LayoutHome } from './layout/home/home';
import { Layout } from './layout/layout';
import { Products } from './layout/products/products';
import { MyProfile } from './layout/my-profile/my-profile';
import { Login } from './layout/login/login';
import { Signup } from './layout/signup/signup';
import { Dashboard } from './dashboard/dashboard';
import { Home } from './dashboard/home/home';
import { Users } from './dashboard/users/users';
import { NotFound } from './not-found/not-found';
import { ProductDetails } from './layout/products/product-details/product-details';
import { authGuard } from './core/guards/auth-guard';
import { adminGuard } from './core/guards/admin-guard';
import { canDeactivateGuard } from './core/guards/can-deactivate-guard';
import { matchGuard } from './core/guards/match-guard';
import { UserResolver } from './core/resolvers/user-resolver';

export const routes: Routes = [
    {path:'',component:Layout,children:[
        {path:'',redirectTo:'home',pathMatch:'full'},
        {path:'home', component:LayoutHome},
        {path:'products-list',component:Products},
        {path:'products-list/:slug',component:ProductDetails},
        // {path:'my-profile',component:MyProfile, canActivate:[authGuard]},
        {path:'my-profile',loadComponent:()=> import('./layout/my-profile/my-profile').then(c=> c.MyProfile), canMatch:[matchGuard]},
        {path:'login',component:Login},
        {path:'signup',component:Signup,canDeactivate:[canDeactivateGuard]}

    ]},
    {path:'dashboard',component:Dashboard,canActivate:[adminGuard],children:[
        {path:'',redirectTo:'home',pathMatch:'full'},
        {path:'home',component:Home},
        {path:'users-list',component:Users,resolve:{
            users : UserResolver
        }}
    ]},
    {path:'**', component:NotFound}
];

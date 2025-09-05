import { Routes } from '@angular/router';
import { authGuard } from './core/guard/auth-guard';
import { Login } from './pages/login/login';
import { Navegacao } from './layouts/navegacao/navegacao';
import { Home } from './pages/home/home';

export const routes: Routes = [
    {
        path: 'login',
        component: Login,
    },
    {
        path: '',
        component: Navegacao,
        canActivate: [authGuard],
        children: [
            {
                path: 'home',
                component: Home,
            }
        ]
    }
];

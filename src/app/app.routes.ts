import { Routes } from '@angular/router';
import { End } from './end/end';
import { Login } from './login/login';
import { PaginaPrincipal } from './pagina-principal/pagina-principal';
import { Login2 } from './login2/login2';


export const routes: Routes = [
    {path: 'log', component: End},
    {path: 'login1', component: Login},
    {path: 'pagina', component: PaginaPrincipal},
    {path: '', component: Login2}
];

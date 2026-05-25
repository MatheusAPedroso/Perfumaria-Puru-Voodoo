import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Login } from './pages/login/login';
import { Cart } from './pages/cart/cart';
import { PerfumeListagem } from './pages/perfume-listagem/perfume-listagem';
import { PerfumeForm } from './pages/perfume-form/perfume-form';
import { UserSignup } from './pages/user-signup/user-signup';
import { AdminLogin } from './pages/admin-login/admin-login';
import { AdminGuard } from './services/adminGuard';

export const routes: Routes = [

   {
    path:"",
    pathMatch: 'full',
    component: Home,
    title: "Home"
   },
   {
    path:"carrinho",
    component: Cart,
    title: "Carrinho"
   },
   {
    path:"perfumes/login",
    component: Login,
    title: "Login"
   },
   {
    path:"cadastro",
    component: UserSignup,
    title: "Criar Conta"
   },
   {
    path:"admin-login",
    component: AdminLogin,
    title: "Login Admin"
   },
   {
    path:"perfumes",
    component: PerfumeListagem,
    title:"Lista de perfumes cadastrados"
   },
   {
      path:"perfumes/incluir",
      component: PerfumeForm,
      canActivate: [AdminGuard],
      title: "Perfumes - incluir"
   },
   {
      path: "perfumes/alterar/:id",
      component: PerfumeForm,
      canActivate: [AdminGuard],
      title: "Perfumes - Alterar"   },
   {
      path: '**',
      redirectTo: '',
      pathMatch: 'full'   }
];

import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';

import { LoginComponent } from './login/login';
import { SignupComponent } from './signup/signup';
import { FoodListComponent } from './food-list/food-list';
import { CartComponent } from './cart/cart';
import { OrderSuccessComponent } from './order-success/order-success';

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(),
    provideRouter([
      { path:'', component:LoginComponent },
      { path:'signup', component:SignupComponent },
      { path:'foods', component:FoodListComponent },
      { path:'cart', component:CartComponent },
      { path:'success', component:OrderSuccessComponent }
    ])
  ]
};
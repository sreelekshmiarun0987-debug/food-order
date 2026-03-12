import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Food{
  id:number;
  name:string;
  price:number;
}

@Injectable({
  providedIn: 'root'
})
export class FoodService {

  private foodApi="http://localhost:8080/api/foods";
  private userApi="http://localhost:8080/api/users";

  constructor(private http:HttpClient){}

  // get food menu
  getFoods():Observable<Food[]>{

    return this.http.get<Food[]>(this.foodApi);

  }

  // register new user
  register(user:any){

    return this.http.post(this.userApi+"/register",user);

  }

  // login user
  login(user:any){

    return this.http.post(this.userApi+"/login",user,{responseType:'text'});

  }

}
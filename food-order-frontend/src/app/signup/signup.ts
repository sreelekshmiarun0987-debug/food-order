import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FoodService } from '../services/food';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './signup.html'
})
export class SignupComponent {

  username="";
  password="";

  constructor(private service:FoodService){}

  register(){

    const user={
      username:this.username,
      password:this.password
    };

    this.service.register(user).subscribe(()=>{
      alert("Account created successfully");
    });

  }

}
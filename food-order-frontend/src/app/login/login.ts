import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { FoodService } from '../services/food';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {

  username = "";
  password = "";

  constructor(
    private service: FoodService,
    private router: Router
  ) {}

  login(){

    const user={
      username:this.username,
      password:this.password
    };

    this.service.login(user).subscribe(res => {

      if(res === "SUCCESS"){

        localStorage.setItem("user", this.username);

        this.router.navigate(['/foods']);

      }
      else{

        alert("Invalid username or password");

      }

    });

  }

  goToSignup(){

    this.router.navigate(['/signup']);

  }

}
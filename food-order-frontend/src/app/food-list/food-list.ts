import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-food-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './food-list.html',
  styleUrls: ['./food-list.css']
})
export class FoodListComponent {

  selectedCategory = "";

  foodOptions: string[] = [];

  selectedFoods: string[] = [];

  cart: string[] = [];

  vegFoods = ["Meals", "Dosa", "Idli", "Veg Pizza"];

  nonVegFoods = ["Chicken Biriyani", "Mandi", "Chicken Pizza", "Burger"];

  constructor(private router: Router) {}

  onCategoryChange(){

    if(this.selectedCategory === "veg"){
      this.foodOptions = this.vegFoods;
    }

    else if(this.selectedCategory === "nonveg"){
      this.foodOptions = this.nonVegFoods;
    }

    this.selectedFoods = [];

  }

  toggleFood(food: string, event: any){

    if(event.target.checked){
      this.selectedFoods.push(food);
    } else {
      this.selectedFoods = this.selectedFoods.filter(f => f !== food);
    }

  }

  addToCart(){

    this.cart = [...this.cart, ...this.selectedFoods];

    alert("Items added to cart");

  }

  viewCart(){

    localStorage.setItem("cart", JSON.stringify(this.cart));

    this.router.navigate(['/cart']);

  }

}
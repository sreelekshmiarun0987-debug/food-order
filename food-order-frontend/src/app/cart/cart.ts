import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
selector:'app-cart',
standalone:true,
imports:[CommonModule],
templateUrl:'./cart.html',
styleUrls:['./cart.css']
})
export class CartComponent implements OnInit{

cartItems:string[]=[];

ngOnInit(){

const data = localStorage.getItem("cart");

if(data){
this.cartItems = JSON.parse(data);
}

}

}
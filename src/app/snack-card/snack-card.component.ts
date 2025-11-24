import { Component,Input } from '@angular/core';
import { PantryService } from '../pantry.service';

@Component({
  selector: 'app-snack-card',
  templateUrl: './snack-card.component.html',
  styleUrls: ['./snack-card.component.css']
})
export class SnackCardComponent {
   @Input() snack:any;
   showOptions=false;
  constructor(private pantry:PantryService){}
   variantList(){
    if(!this.snack.variants) return [];
    return this.snack.variants.map((v:any)=>
    typeof v==='string'?{name:v,price:this.snack.price||0}:v);
  }

  orderVariant(v:any){
    if(!this.snack.available){
      alert('Sorry, this item is currently unavailable.');
      return;
    }
    const orderItem={
      id:this.snack.id+'-'+v.name,
      name:v.name,
      price:v.price,
      category:this.snack.category,
    };
    this.pantry.addToOrder(orderItem);
  }
  order(snack:any,variant?:any){
    if(!snack.available){
      alert(snack.name+"is currently OUT OF STOCK!!");
      return;
    }
    this.pantry.addToOrder(snack,variant);
  }
  getCategoryClass(){
    return 'category-'+this.snack.category.split(' ').join('-');
  }
}

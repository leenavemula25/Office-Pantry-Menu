import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PantryService {

  private snackList = [
    { 
      id:101, 
      name: 'Mixed Fruit Salad',
      available:true,
      category:'Fruit Salad',
      variants:[{name:'Classic Mix',price:55}, {name:'Honey Mix',price:65},{name:'Dry Fruit Topping',price:60}],
      rating:4,
      price: 55,
      imageUrl:'https://images.rawpixel.com/image_png_social_square/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDI0LTEyL3Jhd3BpeGVsX29mZmljZV8zM19waG90b19vZl9mcnVpdF9zYWxhZF9kaXNoX2ZydWl0X2V4cGxvZGluZ19mcl9hYjIxYWU0My1mMTZmLTQ1NDEtODQ0My1lMDU2ZGYyOTU5YjAtbTUzdGlmbWcucG5n.png'
    },
    { 
      id:102, 
      name: 'Tropical Fruit Salad',
      available:true,
      category:'Fruit Salad',
      variants:[{name:'Pineapple Mix',price:60},{name:'Mango Mix',price:70},{name:'Banana Mix',price:60}],
      rating:4.5,
      price:70 ,
      imageUrl:'https://www.creativefabrica.com/wp-content/uploads/2023/07/24/Tropical-Fruit-Salad-in-Bowl-Clipart-Graphics-75309123-2-580x387.png'
    },
    {
      id:103,
      name:'Orange Juice',
      available:true,
      category:'Fruit Juices',
      rating:3,
      price:30,
      imageUrl:'https://png.pngtree.com/thumb_back/fh260/background/20250929/pngtree-vibrant-citrus-orange-juice-splash-artwork-image_19708627.webp '
    },
    {
      id:104,
      name:'Apple Juice',
      available:true,
      category:'Fruit Juices',
      rating:5,
      price:50,
      imageUrl:'https://www.shutterstock.com/image-vector/red-apple-juice-banner-template-260nw-2477726991.jpg'
    },

    {
      id:105,
      name:'Watermelon Juice',
      available:true,
      category:'Fruit Juices',
      rating:3,
      price:55,
      imageUrl:'https://png.pngtree.com/thumb_back/fh260/background/20241026/pngtree-refreshing-watermelon-drink-image_16362723.jpg'
     
    },
    { 
      id:201,
      name: 'Maggie',
      available:true,
      category:'Snacks',
      variants:[{name:'Cheese Maggie',price:60},{name:'Veg maggie',price:50},{name:'Egg Maggie',price:65}] ,
      rating:4,
      price:50,
      imageUrl:'https://media-cache-ec0.pinimg.com/736x/2d/4a/7a/2d4a7a0e8fd4557517209ca83122b279.jpg'
    },
    { 
      id:202,
       name: 'Biscuits',
       available:false,
       category:'Snacks',
      price:10 ,
      imageUrl:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQT2KDQJaGmsSH_Vn2Uo686vw0-ynQi49n88ciorkrFXw0whvi8gekV5xucFpv0DI9NeaM&usqp=CAU'
    },
  
    {
      id:301,
       name:'Sandwiches',
       available:true,
       category:'Snacks',
       variants:[{name:'Veg sandwich',price:40},{name:'Egg Sandwich',price:55},{name:'Chicken Sandwich',price:75}],
        rating:3,
        price:50,
        imageUrl:'https://troovyfoods.com/cdn/shop/articles/Untitled_design-8.png?v=1685624374'
    },
    {
      id:401,
      name:'Burgers',
      available:true,
      category:'Snacks',
      variants:[{name:'Veg Burger',price:80},{name:'Chicken Burger',price:150},{name:'Cheese Burger',price:135},{name:'Double Patty Burger',price:200}],
      rating:3,
      price:80,
      imageUrl:'https://img.freepik.com/free-photo/delicious-vegan-burger-presentation_23-2151910916.jpg?semt=ais_hybrid&w=740&q=80'
    },
    {
      id:501,
      name:'Coffee',
      available:true,
      category:'Beverages',
      variants:[{name:'Black Coffe',price:40},{name:'Cappuccino',price:60},{name:'Latte',price:80},{name:'Americano',price:100},{name:'Cold Coffee',price:150}],
      rating:5,
      price:30,
      imageUrl:'https://quancafedep.com.vn/uploads/2023/11/18/hinh-anh-ca-phe-dep-nhat_092502326.jpeg'
    },
    {
       id:502,
        name: 'Tea',
        available:true,
        category:'Beverages', 
          variants:[{name:'Masala Tea',price:15},{name:'Ginger Tea',price:20},{name:'Lemon Tea',price:35},{name:'Green Tea',price:45}],
        rating:4,
        price:15,
        imageUrl:'https://www.shutterstock.com/image-photo/warm-cup-tea-teapot-green-260nw-1735817102.jpg'
      },
  ];
  getSnacks(){
    return this.snackList;
  }

  private orders:any[]=[];
  getOrders(){
    return this.orders;
  }
  addToOrder(snack:any,variant?:any){
    const itemName=variant?`${snack.name}-${variant.name}`:snack.name;
    const price=variant?variant.price:(snack.price||0);
    let existing=this.orders.find(o=>o.name===itemName);
    if(existing){
      existing.count++;
    }else{
      this.orders.push({
        id:Math.floor(Math.random()*99999),
        name:itemName,
        price:price,
        count:1
      });
    }
  }
  removeFromOrder(id:number){
    this.orders=this.orders.filter(o=>o.id!==id);

  }
  increase(id:number){
    const order=this.orders.find(o=>o.id===id);
    if(order) order.count++;
  }
  decrease(id:number){
    const order=this.orders.find(o=>o.id===id);
    if(order&&order.count>1){
      order.count--;

    }
  }
}

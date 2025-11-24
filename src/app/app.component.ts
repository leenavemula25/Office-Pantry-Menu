import { Component,ViewChild } from '@angular/core';
import { PantryService } from './pantry.service';
import { BsModalService,BsModalRef } from 'ngx-bootstrap/modal';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Assignment-2';
  selectedCategory = '';
  categories: string[] = [];

  @ViewChild('orderModal') orderModal: any;  
  modalRef?: BsModalRef;
  orderRating: number = 3;

  constructor(
    public pantry: PantryService,
    private modalService: BsModalService
  ) {}

  ngOnInit() {
    const backdrops = document.getElementsByClassName('modal-backdrop');
    while (backdrops.length > 0) {
    backdrops[0].parentNode?.removeChild(backdrops[0]);
  }
  document.body.classList.remove('modal-open');
    const items = this.pantry.getSnacks();
    this.categories = Array.from(new Set(items.map(x => x.category)));
  }
  ngAfterViewInit(){
    if(this.modalRef){
      this.modalRef.hide();
    }
  }

  totalItems() {
    const orders = this.pantry.getOrders();
    return orders.reduce((sum, item) => sum + item.count, 0);
  }

  totalPrice() {
    const orders = this.pantry.getOrders();
    return orders.reduce((sum, item) => sum + (item.price * item.count), 0);
  }

  openOrderSuccess() {
    // console.log("debug:place order clicked");
    // const orders=this.pantry.getOrders();
    // console.log("DEBUG:current orders:",orders);
    if (this.pantry.getOrders().length === 0) {
      alert("Your cart is empty!");
      return;
    }
    // console.log("DEBUG:view child reference: ",this.orderModal);
    this.modalRef = this.modalService.show(this.orderModal);
    // try{
    // this.modalRef = this.modalService.show(this.orderModal);
    // console.log("debug:modalRef after SharedWorker():", this.modalRef);
    // }catch(err){
    //   console.log("error opening modal")
    // }
  }
  closeModal() { 
    this.modalRef?.hide();
  }
  submitRating(){
    alert("Thanks for rating:"+this.orderRating+"/5");
    this.closeModal();
  }
 
}
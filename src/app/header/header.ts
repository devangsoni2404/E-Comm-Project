import { Component } from '@angular/core';
import { Router, RouterLink } from "@angular/router";
import { NgFor, NgIf, NgSwitch, NgSwitchCase } from '@angular/common';
import { TitleCasePipe } from '@angular/common';
import { Product } from '../services/product';
import { ProductData } from '../data-type';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, NgIf, NgSwitch,NgSwitchCase,TitleCasePipe,NgFor],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  menuType : string = 'default';
  sellerName : string = '';
  userName  :string = '';
  searchResult: ProductData[] = [];
  constructor(private route:Router,private productService:Product,private changeRef:ChangeDetectorRef){}

  ngOnInit():void{
    this.route.events.subscribe((val:any)=>{
        if(val.url){
          if(localStorage.getItem('seller')&&val.url.includes('seller')){
              console.log("in seller area");
              this.menuType = "seller";
              if(localStorage.getItem('seller')){
                const sellerStore = localStorage.getItem('seller');
                const sellerData = sellerStore && JSON.parse(sellerStore);
                const sellerObj = Array.isArray(sellerData) ? sellerData[0] : sellerData;
                this.sellerName = sellerObj?.name ?? '';
              }
          }else if(localStorage.getItem('user')){
               let userStore = localStorage.getItem('user');
               let userData = userStore && JSON.parse(userStore);
               this.userName = userData.name;
               this.menuType = "user";
          }
          else{
            this.menuType = "default"
            console.log("outside seller");
          }
        }
    })
  }

  logout(){
    localStorage.removeItem('seller');
    this.route.navigate(['/'])
  }

  searchProduct(query:KeyboardEvent){
    const element = query.target as HTMLInputElement | null;
    const value = element?.value?.trim() ?? '';

    if (value.length < 2) {
      this.searchResult = [];
      return;
    }

    this.productService.searchProducts(value).subscribe((result) => {
      this.searchResult = (result ?? []).slice(0, 5);
      this.changeRef.detectChanges();
    });
  }

  clearSearch() {
    this.searchResult = [];
  }

  submitSearch(val:string){
    // console.log(val);
    this.route.navigate([`search/${val}`]);
  }

  userLogout(){
    localStorage.removeItem('user');
    this.route.navigate(['/user-auth']);
  }

}

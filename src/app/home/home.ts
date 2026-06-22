import { Component, OnInit } from '@angular/core';
import { ProductData } from '../data-type';
import { Product } from '../services/product';
import { NgbCarousel, NgbSlide } from '@ng-bootstrap/ng-bootstrap/carousel';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [NgbCarousel, NgbSlide, CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
export class Home implements OnInit {
  popularProducts: undefined | ProductData[];
  trendyProducts: undefined | ProductData[];
  constructor(
    private product: Product,
    private changeRef: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.product.popularProducts().subscribe((data) => {
      console.log(data);
      this.popularProducts = data;
      this.changeRef.detectChanges();
    });

      this.product.trendyProducts().subscribe((data) => {
      console.log(data);
      this.trendyProducts = data;
      this.changeRef.detectChanges();
    });
    
  }
}

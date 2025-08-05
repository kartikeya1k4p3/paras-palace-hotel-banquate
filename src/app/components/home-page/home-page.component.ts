import { Component } from '@angular/core';
import { MainCarouselComponent } from './main-carousel/main-carousel.component';
import { WelcomeMessageComponent } from "./welcome-message/welcome-message.component";
import { MapCallBackFormComponent } from "./map-call-back-form/map-call-back-form.component";
import { OwnersMessageComponent } from './owners-message/owners-message.component';
import { CustomersReviewSwiperComponent } from "./customers-review-swiper/customers-review-swiper.component";

@Component({
  selector: 'app-home-page',
  imports: [MainCarouselComponent, WelcomeMessageComponent, MapCallBackFormComponent, OwnersMessageComponent, CustomersReviewSwiperComponent],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss'
})
export class HomePageComponent {

}

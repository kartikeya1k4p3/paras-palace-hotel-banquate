import { CommonModule, NgFor } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-customers-review-swiper',
  imports: [CommonModule, NgFor],
  templateUrl: './customers-review-swiper.component.html',
  styleUrl: './customers-review-swiper.component.scss'
})
export class CustomersReviewSwiperComponent {
reviews = [
  {
    name: 'Anjali Mehra',
    comment: 'Beautiful venue and the experience was beyond expectations.',
    rating: 5,
    points: [
      'Elegant decorations and lighting',
      'Polite and helpful staff',
      'Smooth event coordination'
    ]
  },
  {
    name: 'Rahul Sharma',
    comment: 'My sister’s wedding was magical here!',
    rating: 4,
    points: [
      'Spacious lawn area',
      'Tasty catering service',
      'Ample parking space'
    ]
  },
  {
    name: 'Priya Verma',
    comment: 'Highly recommend Paras Vatika for big events.',
    rating: 5,
    points: [
      'Easy booking process',
      'Clean and well-maintained premises',
      'Beautiful photo spots'
    ]
  },
  {
    name: 'Amit Joshi',
    comment: 'Wonderful place with excellent arrangements.',
    rating: 4,
    points: [
      'Courteous event staff',
      'Neat and clean restrooms',
      'Cozy rooms for guests'
    ]
  },
  {
    name: 'Neha Kapoor',
    comment: 'Loved the ambiance and professionalism.',
    rating: 5,
    points: [
      'Ambient lighting at night',
      'Professional management',
      'Great food variety'
    ]
  },
  {
    name: 'Rakesh Singh',
    comment: 'One of the best marriage venues in town.',
    rating: 4,
    points: [
      'Huge AC hall',
      'Separate bride/groom rooms',
      'Prompt service'
    ]
  },
  {
    name: 'Sonal Jain',
    comment: 'The customized packages made everything easier.',
    rating: 5,
    points: [
      'Affordable packages',
      'All-inclusive services',
      'Flexible timings'
    ]
  },
  {
    name: 'Karan Malhotra',
    comment: 'Great location and lovely atmosphere.',
    rating: 4,
    points: [
      'Peaceful and lush green surroundings',
      'Decor suited all themes',
      'Quick response from staff'
    ]
  },
  {
    name: 'Meera Tiwari',
    comment: 'Booked for our anniversary and loved the experience.',
    rating: 5,
    points: [
      'Private seating arrangements',
      'Romantic lighting setup',
      'Well-maintained lawn'
    ]
  },
  {
    name: 'Nikhil Bansal',
    comment: 'A go-to place for any family function!',
    rating: 4,
    points: [
      'Clean kitchen and food service',
      'Proper waste management',
      'Elegant entrance decor'
    ]
  },
  {
    name: 'Pooja Saxena',
    comment: 'Absolutely stunning venue with great service.',
    rating: 5,
    points: [
      'Timely event setup',
      'Friendly staff',
      'All amenities covered'
    ]
  },
  {
    name: 'Deepak Verma',
    comment: 'Paras Vatika was a dream location for our reception.',
    rating: 5,
    points: [
      'Spacious banquet area',
      'Impressive lighting',
      'Zero complaints from guests'
    ]
  }
];

  get groupedReviews() {
    const chunks = [];
    for (let i = 0; i < this.reviews.length; i += 3) {
      chunks.push(this.reviews.slice(i, i + 3));
    }
    return chunks;
  }
}

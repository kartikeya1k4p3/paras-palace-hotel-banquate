import { Component, OnInit } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [NgFor, NgIf],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.scss'
})
export class GalleryComponent implements OnInit {
  // Banquate Sections
  banquateGallerySections = [
    { title: 'Stages', key: 'stages', type: 'image' },
    { title: 'Mandap', key: 'mandap', type: 'image' },
    { title: 'Gate Decor', key: 'gate', type: 'image' },
    { title: 'Food Stalls', key: 'stalls', type: 'image' },
    { title: 'Overall Decor', key: 'overAlldecoration', type: 'image' },
    { title: 'Event Videos', key: 'videos', type: 'video' }
  ];

  // Hotel Sections
  hotelGallerySections = [
    { title: 'Hotel Rooms', key: 'rooms', type: 'image' },
    { title: 'Reception Area', key: 'reception', type: 'image' },
    { title: 'Hotel Facilities', key: 'facilities', type: 'image' },
    { title: 'Hotel Videos', key: 'hotelVideos', type: 'video' }
  ];


  banquateDescription = `Paras Palace Hotel & Banquate offers a spacious and well-decorated marriage lawn perfect for weddings, receptions, and large events. The Banquate hall is air-conditioned and features modern lighting, seating, and decor options.`;

  hotelRoomsDescription = `Our hotel rooms are designed for comfort and luxury. Each room is equipped with modern amenities like AC, TV, WiFi, and 24x7 room service, making your stay relaxing and memorable.`;

  // Gallery Data for [0] Banquate, [1] Hotel
  galleryData: any = [
    {
      stages: [
        'gallery/stage-1.webp',
        'gallery/stage-2.webp',
        'gallery/stage-4.webp',
        'gallery/stage-7.webp',
        'gallery/stage-8.jpg',
        'gallery/stage-9.webp'
      ],
      mandap: [
        'gallery/mandap-1.png',
        'gallery/mandap-2.jpg',
        'gallery/mandap-3.JPG',
        'gallery/mandap-4.jpg',
        'gallery/mandap-5.webp'
      ],
      gate: [
        'gallery/gate-1.jpeg',
        'gallery/gate-2.webp',
        'gallery/gate-7.jpg',
        'gallery/gate-4.webp',
        'gallery/gate-5.JPG',
      ],
      stalls: [
        'gallery/stall-1.avif',
        'gallery/stall-2.avif',
        'gallery/stall-3.webp',
        'gallery/stall-4.jpg',
        'gallery/stall-5.JPG'
      ],
      overAlldecoration: [
        'gallery/overall-3.jpg',
        'gallery/overall-4.jpg',
        'gallery/gate-6.webp',
        'gallery/main-building.webp',
        'gallery/DSC_8344.JPG'
      ],
      videos: [
        'assets/videos/event1.mp4',
        'assets/videos/event2.mp4',
        'https://example.com/videos/event3.mp4',
        'https://example.com/videos/event4.mp4',
        'https://example.com/videos/event5.mp4'
      ]
    },
    {
      rooms: ['deluxe-room.jpg', 'super-delux-room.jpg', 'executive-room.jpg'],
      reception: ['hotel-reception-1.jpg', 'hotel-reception-2.webp', 'hotel-reception-3.avif'],
      facilities: ['facilities-1.jpg', 'facility-2.jpg', 'facilities-3.webp'],
      hotelVideos: ['assets/videos/hotel-tour1.mp4', 'assets/videos/hotel-tour2.mp4']
    }
  ];

  constructor() { }

  ngOnInit(): void { }
}

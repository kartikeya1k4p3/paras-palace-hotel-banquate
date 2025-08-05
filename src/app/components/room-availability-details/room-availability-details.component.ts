import { NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-room-availability-details',
  imports: [NgIf, NgFor],
  templateUrl: './room-availability-details.component.html',
  styleUrl: './room-availability-details.component.scss'
})
export class RoomAvailabilityDetailsComponent {
 hotelRoomAvailability = [
  // Deluxe Rooms
  {
    roomNumber: 101,
    type: 'Deluxe',
    pricePerNight: 2000,
    isBooked: false,
    bedType: 'Queen',
    floor: 1,
    amenities: ['Wi-Fi', 'AC', 'TV', 'Room Service', 'Attached Bathroom']
  },
  {
    roomNumber: 102,
    type: 'Deluxe',
    pricePerNight: 2000,
    isBooked: true,
    bedType: 'Queen',
    floor: 1,
    amenities: ['Wi-Fi', 'AC', 'TV', 'Room Service', 'Attached Bathroom']
  },
  {
    roomNumber: 103,
    type: 'Deluxe',
    pricePerNight: 2000,
    isBooked: false,
    bedType: 'Queen',
    floor: 1,
    amenities: ['Wi-Fi', 'AC', 'TV', 'Room Service', 'Attached Bathroom']
  },
  {
    roomNumber: 104,
    type: 'Deluxe',
    pricePerNight: 2000,
    isBooked: false,
    bedType: 'Twin',
    floor: 1,
    amenities: ['Wi-Fi', 'AC', 'TV', 'Room Service', 'Attached Bathroom']
  },
  {
    roomNumber: 105,
    type: 'Deluxe',
    pricePerNight: 2000,
    isBooked: true,
    bedType: 'Queen',
    floor: 1,
    amenities: ['Wi-Fi', 'AC', 'TV', 'Room Service', 'Attached Bathroom']
  },
  {
    roomNumber: 106,
    type: 'Deluxe',
    pricePerNight: 2000,
    isBooked: false,
    bedType: 'Twin',
    floor: 2,
    amenities: ['Wi-Fi', 'AC', 'TV', 'Room Service', 'Attached Bathroom']
  },
  {
    roomNumber: 107,
    type: 'Deluxe',
    pricePerNight: 2000,
    isBooked: false,
    bedType: 'Queen',
    floor: 2,
    amenities: ['Wi-Fi', 'AC', 'TV', 'Room Service', 'Attached Bathroom']
  },
  {
    roomNumber: 108,
    type: 'Deluxe',
    pricePerNight: 2000,
    isBooked: true,
    bedType: 'Queen',
    floor: 2,
    amenities: ['Wi-Fi', 'AC', 'TV', 'Room Service', 'Attached Bathroom']
  },
  {
    roomNumber: 109,
    type: 'Deluxe',
    pricePerNight: 2000,
    isBooked: false,
    bedType: 'Twin',
    floor: 2,
    amenities: ['Wi-Fi', 'AC', 'TV', 'Room Service', 'Attached Bathroom']
  },
  {
    roomNumber: 110,
    type: 'Deluxe',
    pricePerNight: 2000,
    isBooked: true,
    bedType: 'Queen',
    floor: 2,
    amenities: ['Wi-Fi', 'AC', 'TV', 'Room Service', 'Attached Bathroom']
  },

  // Super Deluxe Rooms
  {
    roomNumber: 201,
    type: 'Super Deluxe',
    pricePerNight: 3000,
    isBooked: false,
    bedType: 'King',
    floor: 2,
    amenities: ['Wi-Fi', 'AC', 'TV', 'Mini Fridge', 'Balcony', 'Room Service']
  },
  {
    roomNumber: 202,
    type: 'Super Deluxe',
    pricePerNight: 3000,
    isBooked: true,
    bedType: 'King',
    floor: 2,
    amenities: ['Wi-Fi', 'AC', 'TV', 'Mini Fridge', 'Balcony', 'Room Service']
  },
  {
    roomNumber: 203,
    type: 'Super Deluxe',
    pricePerNight: 3000,
    isBooked: false,
    bedType: 'King',
    floor: 3,
    amenities: ['Wi-Fi', 'AC', 'TV', 'Mini Fridge', 'Balcony', 'Room Service']
  },
  {
    roomNumber: 204,
    type: 'Super Deluxe',
    pricePerNight: 3000,
    isBooked: false,
    bedType: 'King',
    floor: 3,
    amenities: ['Wi-Fi', 'AC', 'TV', 'Mini Fridge', 'Balcony', 'Room Service']
  },
  {
    roomNumber: 205,
    type: 'Super Deluxe',
    pricePerNight: 3000,
    isBooked: true,
    bedType: 'King',
    floor: 3,
    amenities: ['Wi-Fi', 'AC', 'TV', 'Mini Fridge', 'Balcony', 'Room Service']
  },
  {
    roomNumber: 206,
    type: 'Super Deluxe',
    pricePerNight: 3000,
    isBooked: false,
    bedType: 'King',
    floor: 3,
    amenities: ['Wi-Fi', 'AC', 'TV', 'Mini Fridge', 'Balcony', 'Room Service']
  },

  // Executive Rooms
  {
    roomNumber: 301,
    type: 'Executive',
    pricePerNight: 4500,
    isBooked: false,
    bedType: 'King',
    floor: 3,
    amenities: ['Wi-Fi', 'AC', 'TV', 'Jacuzzi', 'Mini Bar', 'Balcony', 'Lounge Access']
  },
  {
    roomNumber: 302,
    type: 'Executive',
    pricePerNight: 4500,
    isBooked: true,
    bedType: 'King',
    floor: 3,
    amenities: ['Wi-Fi', 'AC', 'TV', 'Jacuzzi', 'Mini Bar', 'Balcony', 'Lounge Access']
  },
  {
    roomNumber: 303,
    type: 'Executive',
    pricePerNight: 4500,
    isBooked: false,
    bedType: 'King',
    floor: 4,
    amenities: ['Wi-Fi', 'AC', 'TV', 'Jacuzzi', 'Mini Bar', 'Balcony', 'Lounge Access']
  },
  {
    roomNumber: 304,
    type: 'Executive',
    pricePerNight: 4500,
    isBooked: false,
    bedType: 'King',
    floor: 4,
    amenities: ['Wi-Fi', 'AC', 'TV', 'Jacuzzi', 'Mini Bar', 'Balcony', 'Lounge Access']
  }
];


  bookRoom(roomNumber: number): void {
    const room = this.hotelRoomAvailability.find(r => r.roomNumber === roomNumber);
    if (room && !room.isBooked) {
      room.isBooked = true;
      alert(`Room ${roomNumber} has been booked successfully!`);
    }
  }
}

import { DatePipe, NgClass, NgFor } from '@angular/common';
import { Component, OnInit, Pipe } from '@angular/core';

interface Booking {
  name: string;
  eventDate: string;
  eventDay: string;
  bookingStatus: 'Confirmed' | 'Pending' | 'Cancelled';
  bookingAmount: number;
  adhaarCardImg: string; // This would typically be a URL
  address: string;
}

@Component({
  selector: 'app-booked-dates',
  imports: [ NgClass, NgFor, DatePipe ],
  templateUrl: './booked-dates.component.html',
  styleUrl: './booked-dates.component.scss'
})
export class BookedDatesComponent implements OnInit {

bookings: Booking[] = [
  {
    name: "Aarav Mehta",
    eventDate: "2025-11-20",
    eventDay: "Thursday",
    bookingStatus: "Confirmed",
    bookingAmount: 30000,
    adhaarCardImg: "https://example.com/aadhaar1.jpg",
    address: "45 MG Road, Bhopal, MP"
  },
  {
    name: "Diya Sharma",
    eventDate: "2025-12-05",
    eventDay: "Friday",
    bookingStatus: "Pending",
    bookingAmount: 28000,
    adhaarCardImg: "",
    address: "12 Nehru Nagar, Bhopal, MP"
  },
  {
    name: "Kabir Singh",
    eventDate: "2026-02-10",
    eventDay: "Tuesday",
    bookingStatus: "Confirmed",
    bookingAmount: 35000,
    adhaarCardImg: "https://example.com/aadhaar3.jpg",
    address: "201 Arera Colony, Bhopal, MP"
  },
  {
    name: "Isha Verma",
    eventDate: "2026-01-20",
    eventDay: "Tuesday",
    bookingStatus: "Confirmed",
    bookingAmount: 27000,
    adhaarCardImg: "",
    address: "99 Indrapuri, Bhopal, MP"
  },
  {
    name: "Vivaan Kapoor",
    eventDate: "2026-03-14",
    eventDay: "Saturday",
    bookingStatus: "Pending",
    bookingAmount: 29000,
    adhaarCardImg: "",
    address: "6 TT Nagar, Bhopal, MP"
  },
  {
    name: "Anaya Chauhan",
    eventDate: "2025-11-25",
    eventDay: "Tuesday",
    bookingStatus: "Cancelled",
    bookingAmount: 26000,
    adhaarCardImg: "https://example.com/aadhaar6.jpg",
    address: "301 BDA Colony, Bhopal, MP"
  },
  {
    name: "Aryan Malhotra",
    eventDate: "2025-12-10",
    eventDay: "Wednesday",
    bookingStatus: "Confirmed",
    bookingAmount: 40000,
    adhaarCardImg: "https://example.com/aadhaar7.jpg",
    address: "72 Shahpura, Bhopal, MP"
  },
  {
    name: "Meera Joshi",
    eventDate: "2026-02-15",
    eventDay: "Sunday",
    bookingStatus: "Pending",
    bookingAmount: 31000,
    adhaarCardImg: "https://example.com/aadhaar8.jpg",
    address: "15 Kolar Road, Bhopal, MP"
  },
  {
    name: "Rohan Batra",
    eventDate: "2025-11-22",
    eventDay: "Saturday",
    bookingStatus: "Confirmed",
    bookingAmount: 27000,
    adhaarCardImg: "",
    address: "33 Hamidia Road, Bhopal, MP"
  },
  {
    name: "Saanvi Ahuja",
    eventDate: "2026-01-25",
    eventDay: "Sunday",
    bookingStatus: "Cancelled",
    bookingAmount: 26000,
    adhaarCardImg: "https://example.com/aadhaar10.jpg",
    address: "87 Ayodhya Bypass, Bhopal, MP"
  },
  {
    name: "Yug Taneja",
    eventDate: "2026-02-20",
    eventDay: "Friday",
    bookingStatus: "Confirmed",
    bookingAmount: 33000,
    adhaarCardImg: "",
    address: "28 Hoshangabad Road, Bhopal, MP"
  },
  {
    name: "Myra Khanna",
    eventDate: "2025-12-01",
    eventDay: "Monday",
    bookingStatus: "Pending",
    bookingAmount: 29000,
    adhaarCardImg: "https://example.com/aadhaar12.jpg",
    address: "66 Lalghati, Bhopal, MP"
  },
  {
    name: "Lakshya Goyal",
    eventDate: "2025-11-18",
    eventDay: "Tuesday",
    bookingStatus: "Confirmed",
    bookingAmount: 31000,
    adhaarCardImg: "https://example.com/aadhaar13.jpg",
    address: "102 Minal Residency, Bhopal, MP"
  },
  {
    name: "Avni Bansal",
    eventDate: "2026-03-10",
    eventDay: "Tuesday",
    bookingStatus: "Cancelled",
    bookingAmount: 25000,
    adhaarCardImg: "",
    address: "18 Subhash Nagar, Bhopal, MP"
  },
  {
    name: "Reyansh Sinha",
    eventDate: "2026-01-30",
    eventDay: "Friday",
    bookingStatus: "Confirmed",
    bookingAmount: 39000,
    adhaarCardImg: "https://example.com/aadhaar15.jpg",
    address: "57 Ashoka Garden, Bhopal, MP"
  },
  {
    name: "Aahana Tripathi",
    eventDate: "2026-02-28",
    eventDay: "Saturday",
    bookingStatus: "Pending",
    bookingAmount: 32000,
    adhaarCardImg: "https://example.com/aadhaar16.jpg",
    address: "24 Danish Kunj, Bhopal, MP"
  },
  {
    name: "Hriday Jain",
    eventDate: "2025-12-08",
    eventDay: "Monday",
    bookingStatus: "Confirmed",
    bookingAmount: 27000,
    adhaarCardImg: "https://example.com/aadhaar17.jpg",
    address: "11 Kohefiza, Bhopal, MP"
  },
  {
    name: "Kiara Rajput",
    eventDate: "2025-11-30",
    eventDay: "Sunday",
    bookingStatus: "Pending",
    bookingAmount: 28000,
    adhaarCardImg: "https://example.com/aadhaar18.jpg",
    address: "35 Barkheda Pathani, Bhopal, MP"
  },
  {
    name: "Arjun Thakur",
    eventDate: "2026-03-05",
    eventDay: "Thursday",
    bookingStatus: "Confirmed",
    bookingAmount: 36000,
    adhaarCardImg: "https://example.com/aadhaar19.jpg",
    address: "44 Chuna Bhatti, Bhopal, MP"
  },
  {
    name: "Navya Rathore",
    eventDate: "2026-01-17",
    eventDay: "Saturday",
    bookingStatus: "Cancelled",
    bookingAmount: 25500,
    adhaarCardImg: "https://example.com/aadhaar20.jpg",
    address: "60 Gandhi Nagar, Bhopal, MP"
  }
];

constructor () {} 

ngOnInit(): void {
  
}

}

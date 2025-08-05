import { Routes } from '@angular/router';
import { HomePageComponent } from './components/home-page/home-page.component';
import { AboutUsComponent } from './components/about-us/about-us.component';
import { ContactUsComponent } from './components/contact-us/contact-us.component';
import { GalleryComponent } from './components/gallery/gallery.component';
import { BookNowComponent } from './components/book-now/book-now.component';
import { PackageDetailsComponent } from './components/package-details/package-details.component';
import { PageNotFoundComponent } from './components/page-not-found/page-not-found.component';
import { CustomisedPackagesComponent } from './components/customised-packages/customised-packages.component';
import { BookedDatesComponent } from './components/booked-dates/booked-dates.component';
import { AdminComponent } from './admin/admin/admin.component';
import { DashboardComponent } from './admin/dashboard/dashboard.component';
import { HotelDetailsComponent } from './components/hotel-details/hotel-details.component';
import { HotelBookingFormComponent } from './components/hotel-booking-form/hotel-booking-form.component';
import { RoomAvailabilityDetailsComponent } from './components/room-availability-details/room-availability-details.component';

export const routes: Routes = [
  { path: '', component: HomePageComponent },
  { path: 'about-us', component: AboutUsComponent },
  { path: 'contact-us', component: ContactUsComponent },
  { path: 'gallery', component: GalleryComponent },

  // Banquet Services
  {
    path: 'banquet',
    children: [
      { path: 'booked-dates', component: BookedDatesComponent },
      { path: 'standard-packages', component: PackageDetailsComponent },
      { path: 'customised-packages', component: CustomisedPackagesComponent },
      { path: 'book-now', component: BookNowComponent }
    ]
  },

  // Hotel Services
  {
    path: 'hotel',
    children: [
      { path: 'room-availability', component: RoomAvailabilityDetailsComponent },
      { path: 'room-packages', component: HotelDetailsComponent },
      { path: 'hotel-booking', component: HotelBookingFormComponent }
    ]
  },

  // Admin
  { path: 'admin', component: AdminComponent },
  { path: 'admin/dashboard', component: DashboardComponent },

  // 404
  { path: '**', component: PageNotFoundComponent }
];



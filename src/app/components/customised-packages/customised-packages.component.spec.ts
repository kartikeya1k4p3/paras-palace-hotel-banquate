import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomisedPackagesComponent } from './customised-packages.component';

describe('CustomisedPackagesComponent', () => {
  let component: CustomisedPackagesComponent;
  let fixture: ComponentFixture<CustomisedPackagesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomisedPackagesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CustomisedPackagesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

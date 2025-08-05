import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MapCallBackFormComponent } from './map-call-back-form.component';

describe('MapCallBackFormComponent', () => {
  let component: MapCallBackFormComponent;
  let fixture: ComponentFixture<MapCallBackFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MapCallBackFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MapCallBackFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

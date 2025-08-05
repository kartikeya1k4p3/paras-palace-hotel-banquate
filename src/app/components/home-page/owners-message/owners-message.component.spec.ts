import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OwnersMessageComponent } from './owners-message.component';

describe('OwnersMessageComponent', () => {
  let component: OwnersMessageComponent;
  let fixture: ComponentFixture<OwnersMessageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OwnersMessageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OwnersMessageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConnectionTestButtonComponent } from './connection-test-button.component';

describe('ConnectionTestButtonComponent', () => {
  let component: ConnectionTestButtonComponent;
  let fixture: ComponentFixture<ConnectionTestButtonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConnectionTestButtonComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConnectionTestButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

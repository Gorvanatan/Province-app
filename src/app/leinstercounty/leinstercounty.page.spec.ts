import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LeinstercountyPage } from './leinstercounty.page';

describe('LeinstercountyPage', () => {
  let component: LeinstercountyPage;
  let fixture: ComponentFixture<LeinstercountyPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(LeinstercountyPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

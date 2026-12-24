import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StaffCard } from './staff-card';

describe('StaffCard', () => {
  let component: StaffCard;
  let fixture: ComponentFixture<StaffCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StaffCard],
    }).compileComponents();

    fixture = TestBed.createComponent(StaffCard);
    component = fixture.componentInstance;
    // staff is input.required(): set it BEFORE the first render.
    fixture.componentRef.setInput('staff', {
      id: 1,
      name: 'Test Member',
      department: 'Engineering',
      role: 'Associate professor',
      bio: 'A short bio.',
      quote: 'A quote.',
      photo: 'images/placeholder-portrait.svg',
      featured: false,
    });
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

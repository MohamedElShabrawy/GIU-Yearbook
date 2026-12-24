import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { StudentCard } from './student-card';

describe('StudentCard', () => {
  let component: StudentCard;
  let fixture: ComponentFixture<StudentCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentCard],
      // The card is a routerLink.
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(StudentCard);
    component = fixture.componentInstance;
    // student is input.required(): set it BEFORE the first render.
    fixture.componentRef.setInput('student', {
      id: 1,
      name: 'Maya Hassan',
      faculty: 'Engineering',
      classYear: 2028,
      quote: 'Build things that make a difference.',
      photo: 'images/placeholder-portrait.svg',
      featured: true,
    });
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

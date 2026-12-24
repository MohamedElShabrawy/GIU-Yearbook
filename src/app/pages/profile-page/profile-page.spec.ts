/* =====================================================================
   FILE: src/app/pages/profile-page/profile-page.spec.ts
   LEVEL: UNIT test of a component with FAKE services.
   WHAT: LAB 9: the page asks for exactly ONE student (getStudent) instead
         of searching the whole list.
   ===================================================================== */
import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';

import { Student } from '../../models/student.model';
import { AuthService } from '../../services/auth.service';
import { StoryDraftService } from '../../services/story-draft.service';
import { StudentService } from '../../services/student.service';
import { ProfilePage } from './profile-page';

describe('ProfilePage (unit)', () => {
  let fixture: ComponentFixture<ProfilePage>;
  let el: HTMLElement;

  const maya: Student = {
    id: 1,
    name: 'Maya Hassan',
    faculty: 'Engineering',
    classYear: 2028,
    quote: 'Build things that make a difference.',
    photo: 'images/placeholder-portrait.svg',
    featured: true,
  };

  const getStudent = vi.fn();
  const drafts = { load: vi.fn(), save: vi.fn() };
  const auth = {
    currentUser: signal({ studentId: 1, name: 'Maya Hassan' }),
    logout: vi.fn(),
  };

  const quote = () => el.querySelector('[formControlName="quote"]') as HTMLTextAreaElement;

  async function render(): Promise<void> {
    fixture = TestBed.createComponent(ProfilePage);
    el = fixture.nativeElement;
    await fixture.whenStable();
  }

  beforeEach(() => {
    getStudent.mockReset();
    getStudent.mockReturnValue(of(maya));
    drafts.load.mockReset();
    drafts.load.mockReturnValue(null);

    TestBed.configureTestingModule({
      imports: [ProfilePage],
      providers: [
        provideRouter([]),
        { provide: StudentService, useValue: { getStudent } },
        { provide: StoryDraftService, useValue: drafts },
        { provide: AuthService, useValue: auth },
      ],
    });
  });

  it('asks for the signed-in student only', async () => {
    await render();

    expect(getStudent).toHaveBeenCalledTimes(1);
    expect(getStudent).toHaveBeenCalledWith(1);
  });

  it('fills the form with the quote of that student', async () => {
    await render();

    expect(quote().value).toBe(maya.quote);
  });

  it('prefers a saved draft over the directory data', async () => {
    drafts.load.mockReturnValue({
      values: { quote: 'My draft quote.', story: '', moment: '', next: '', consent: false },
      savedAt: '2026-12-24T10:00:00.000Z',
    });
    await render();

    expect(quote().value).toBe('My draft quote.');
  });
});

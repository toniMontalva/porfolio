import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SkillsComponent } from './skills.component';

describe('SkillsComponent', () => {
  let fixture: ComponentFixture<SkillsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ declarations: [SkillsComponent] }).compileComponents();

    fixture = TestBed.createComponent(SkillsComponent);
    fixture.detectChanges();
  });

  it('should say where each skill was used, without percentages', () => {
    const element: HTMLElement = fixture.nativeElement;
    const places = Array.from(element.querySelectorAll('dd'));

    expect(places.length).toBe(element.querySelectorAll('dt').length);
    expect(places.every(place => place.textContent.trim() !== '')).toBeTrue();
    expect(element.textContent).not.toContain('%');
  });
});

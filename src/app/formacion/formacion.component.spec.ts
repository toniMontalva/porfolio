import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormacionComponent } from './formacion.component';

describe('FormacionComponent', () => {
  let fixture: ComponentFixture<FormacionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ declarations: [FormacionComponent] }).compileComponents();

    fixture = TestBed.createComponent(FormacionComponent);
    fixture.detectChanges();
  });

  it('should give each certificate link its own name', () => {
    const links: HTMLElement[] = Array.from(fixture.nativeElement.querySelectorAll('a'));
    const names = links.map(link => link.textContent.replace(/\s+/g, ' ').trim());

    expect(links.length).toBe(4);
    expect(new Set(names).size).toBe(4);
  });
});

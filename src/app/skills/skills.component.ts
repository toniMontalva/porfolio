import { Component } from '@angular/core';

import { SKILL_GROUPS } from '../content/skills';

@Component({
  selector: 'app-skills',
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.scss'],
})
export class SkillsComponent {
  groups = SKILL_GROUPS;
}

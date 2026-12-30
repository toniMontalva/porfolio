import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { FormacionComponent } from './formacion.component';

describe('FormacionComponent', () => {
  let component: FormacionComponent;
  let fixture: ComponentFixture<FormacionComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ FormacionComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(FormacionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should keep the same button when the details open', () => {
    const button: HTMLElement = fixture.nativeElement.querySelector('.btn');

    button.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.btn')).toBe(button);
    expect(button.textContent).toContain('Cerrar info');
    expect(fixture.nativeElement.textContent).toContain('Databricks');
  });
});

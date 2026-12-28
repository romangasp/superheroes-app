import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormComponent } from './form.component';
import { FORM_CONFIG } from '../../features/superheros/pages/superheros-page/form-config/superhero-form.config';

describe('FormComponent', () => {
  let component: FormComponent;
  let fixture: ComponentFixture<FormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('config', FORM_CONFIG);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the inputs and sliders from the config', () => {
    expect(fixture.nativeElement.querySelectorAll('app-input').length).toBe(2);
    expect(fixture.nativeElement.querySelectorAll('app-slider').length).toBe(6);
  });
});

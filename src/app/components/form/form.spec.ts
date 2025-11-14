import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormComponent } from './form';
import { FormsModule } from '@angular/forms';

describe('Form Component', () => {
  let component: FormComponent;
  let fixture: ComponentFixture<FormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormComponent, FormsModule]
    }).compileComponents();

    fixture = TestBed.createComponent(FormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create Form component', () => {
    expect(component).toBeTruthy();
  });

  it('should emit saveUser when form is valid', () => {
    const spy = jest.spyOn(component.saveUser, 'emit');
    component.name = 'John';
    component.email = 'john@example.com';
    const mockForm = { valid: true, resetForm: jest.fn() };
    component.onSave(mockForm);
    expect(spy).toHaveBeenCalledWith({ name: 'Manav', email: 'manav@gmail.com' });
  });

  it('should not emit saveUser when form is invalid', () => {
    const spy = jest.spyOn(component.saveUser, 'emit');
    const mockForm = { valid: false, resetForm: jest.fn() };
    component.onSave(mockForm);
    expect(spy).not.toHaveBeenCalled();
  });

  it('should emit displayUser on typing', () => {
    const spy = jest.spyOn(component.displayUser, 'emit');
    component.name = 'Jenne';
    component.email = 'geethika.geethika@capgemini.com';
    component.onTyping();
    expect(spy).toHaveBeenCalledWith({ name: 'Jenne', email: 'geethika.geethika@capgemini.com' });
  });

  it('should clear name and email after successful save', () => {
    component.name = 'Manav';
    component.email = 'manav@gmail.com';
    const mockForm = { valid: true, resetForm: jest.fn() };
    component.onSave(mockForm);
    expect(component.name).toBe('');
    expect(component.email).toBe('');
  });
});
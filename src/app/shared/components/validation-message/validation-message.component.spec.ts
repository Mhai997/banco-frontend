import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ValidationMessageComponent } from './validation-message.component';

describe('ValidationMessageComponent', () => {
  let component: ValidationMessageComponent;
  let fixture: ComponentFixture<ValidationMessageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ValidationMessageComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(ValidationMessageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have default type as error', () => {
    expect(component.type).toBe('error');
  });

  it('should not show message by default', () => {
    expect(component.show).toBe(false);
  });

  it('should display message when show is true', () => {
    component.show = true;
    component.message = 'Test error message';
    fixture.detectChanges();
    
    const messageElement = fixture.nativeElement.querySelector('.validation-message');
    expect(messageElement).toBeTruthy();
    expect(messageElement.textContent).toContain('Test error message');
  });

  it('should hide message when show is false', () => {
    component.show = false;
    fixture.detectChanges();
    
    const messageElement = fixture.nativeElement.querySelector('.validation-message');
    expect(messageElement).toBeFalsy();
  });

  it('should apply correct class for error type', () => {
    component.show = true;
    component.type = 'error';
    fixture.detectChanges();
    
    const messageElement = fixture.nativeElement.querySelector('.validation-message');
    expect(messageElement.classList.contains('error')).toBeTruthy();
  });

  it('should apply correct class for success type', () => {
    component.show = true;
    component.type = 'success';
    fixture.detectChanges();
    
    const messageElement = fixture.nativeElement.querySelector('.validation-message');
    expect(messageElement.classList.contains('success')).toBeTruthy();
  });

  it('should apply correct class for warning type', () => {
    component.show = true;
    component.type = 'warning';
    fixture.detectChanges();
    
    const messageElement = fixture.nativeElement.querySelector('.validation-message');
    expect(messageElement.classList.contains('warning')).toBeTruthy();
  });

  it('should apply correct class for info type', () => {
    component.show = true;
    component.type = 'info';
    fixture.detectChanges();
    
    const messageElement = fixture.nativeElement.querySelector('.validation-message');
    expect(messageElement.classList.contains('info')).toBeTruthy();
  });

  it('should display correct icon for each type', () => {
    const types: Array<'error' | 'success' | 'warning' | 'info'> = ['error', 'success', 'warning', 'info'];
    const icons = ['⚠', '✓', '⚠', 'ℹ'];

    types.forEach((type, index) => {
      component.show = true;
      component.type = type;
      fixture.detectChanges();
      
      const iconElement = fixture.nativeElement.querySelector('.icon');
      expect(iconElement.textContent.trim()).toBe(icons[index]);
    });
  });
});

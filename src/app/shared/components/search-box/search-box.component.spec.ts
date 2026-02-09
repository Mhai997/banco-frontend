import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SearchBoxComponent } from './search-box.component';
import { FormsModule } from '@angular/forms';

describe('SearchBoxComponent', () => {
  let component: SearchBoxComponent;
  let fixture: ComponentFixture<SearchBoxComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SearchBoxComponent],
      imports: [FormsModule]
    }).compileComponents();

    fixture = TestBed.createComponent(SearchBoxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have default placeholder', () => {
    expect(component.placeholder).toBe('Buscar...');
  });

  it('should accept custom placeholder', () => {
    component.placeholder = 'Buscar cliente...';
    expect(component.placeholder).toBe('Buscar cliente...');
  });

  it('should emit searchChange when onSearchChange is called', (done) => {
    component.searchTerm = 'test';
    
    component.searchChange.subscribe(term => {
      expect(term).toBe('test');
      done();
    });

    component.onSearchChange();
  });

  it('should clear search term and emit empty string on clearSearch', (done) => {
    component.searchTerm = 'test';
    
    component.searchChange.subscribe(term => {
      expect(term).toBe('');
      expect(component.searchTerm).toBe('');
      done();
    });

    component.clearSearch();
  });

  it('should show clear button when searchTerm has value', () => {
    component.searchTerm = 'test';
    fixture.detectChanges();
    
    const clearButton = fixture.nativeElement.querySelector('.clear-button');
    expect(clearButton).toBeTruthy();
  });

  it('should hide clear button when searchTerm is empty', () => {
    component.searchTerm = '';
    fixture.detectChanges();
    
    const clearButton = fixture.nativeElement.querySelector('.clear-button');
    expect(clearButton).toBeFalsy();
  });
});

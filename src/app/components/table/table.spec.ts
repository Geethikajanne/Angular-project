
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TableComponent } from './table';

describe('Table Component', () => {
  let component: TableComponent;
  let fixture: ComponentFixture<TableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(TableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create Table component', () => {
    expect(component).toBeTruthy();
  });

  it('should render no rows when saveUser is empty', () => {
    component.saveUser = [];
    fixture.detectChanges();
    const rows = fixture.nativeElement.querySelectorAll('tbody tr');
    expect(rows.length).toBe(0);
  });

  it('should render rows for saveUser', () => {
    component.saveUser = [
      { name: 'Manav', email: 'manav@gmail.com' },
      { name: 'Jenne', email: 'geethika.geethika@capgemini.com' }
    ];
    fixture.detectChanges();
    const rows = fixture.nativeElement.querySelectorAll('tbody tr');
    expect(rows.length).toBe(2);
    expect(rows[0].textContent).toContain('Manav');
    expect(rows[1].textContent).toContain('Jenne');
  });

  it('should render live preview row when displayUser is set', () => {
    component.displayUser = { name: 'Preview', email: 'preview@example.com' };
    fixture.detectChanges();
    const previewRow = fixture.nativeElement.querySelector('.live-preview');
    expect(previewRow).toBeTruthy();
    expect(previewRow.textContent).toContain('Preview');
  });

  it('should not render live preview row when displayUser is null', () => {
    component.displayUser = null;
    fixture.detectChanges();
    const previewRow = fixture.nativeElement.querySelector('.live-preview');
    expect(previewRow).toBeNull();
  });
});

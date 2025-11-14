
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Footer } from './footer';

describe('Footer Component', () => {
  let component: Footer;
  let fixture: ComponentFixture<Footer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Footer]
    }).compileComponents();

    fixture = TestBed.createComponent(Footer);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the Footer component', () => {
    expect(component).toBeTruthy();
  });

  it('should have default title as "Angularproject | Jenne Geethika"', () => {
    expect(component.title()).toBe('Angularproject  | Jenne Geethika');
  });

  it('should render title in the template', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.footer')?.textContent).toContain('Angularproject |Jenne Geethika');
  });
});

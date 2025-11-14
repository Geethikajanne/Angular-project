import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { Footer } from './components/footer/footer';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });
  
  it('should render title in the template', () => {
  const fixture = TestBed.createComponent(Footer);
  fixture.detectChanges();
  const compiled = fixture.nativeElement as HTMLElement;
  const text = compiled.querySelector('footer')?.textContent?.replace(/\s+/g, ' ').trim();
  expect(text).toContain('Angularproject | Jenne Geethika');
});
});


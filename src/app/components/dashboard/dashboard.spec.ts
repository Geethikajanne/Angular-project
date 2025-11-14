import { ComponentFixture,TestBed } from '@angular/core/testing';
import { Dashboard } from './dashboard';

describe('Dashboard Component', () => {
  let component: Dashboard;
  let fixture: ComponentFixture<Dashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Dashboard]
    }).compileComponents();

    fixture = TestBed.createComponent(Dashboard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create Dashboard component', () => {
    expect(component).toBeTruthy();
  });

  it('should add user to saveUser array', () => {
    const user = { name: 'Manav', email: 'manav@gmail.com' };
    component.addUser(user);
    expect(component.saveUser.length).toBe(1);
    expect(component.saveUser[0]).toEqual(user);
  });

  it('should update displayUser', () => {
    const user = { name: 'Jenne', email: 'geethika.geethika@capgemini.com' };
    component.updateRow(user);
    expect(component.displayUser).toEqual(user);
  });

  it('should handle empty saveUser array initially', () => {
    expect(component.saveUser).toEqual([]);
  });

  it('should reset displayUser to null after adding user', () => {
    const user = { name: 'Manav Verma', email: 'manav.verma@capgemini.com' };
    component.displayUser = { name: 'Preview', email: 'preview@example.com' };
    component.addUser(user);
    expect(component.displayUser).toBeNull();
  });
});

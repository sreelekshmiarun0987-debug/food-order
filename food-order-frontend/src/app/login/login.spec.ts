import { TestBed } from '@angular/core/testing';
import { LoginComponent } from './login';

describe('LoginComponent', () => {

  beforeEach(async () => {

    await TestBed.configureTestingModule({
      imports: [LoginComponent]
    }).compileComponents();

  });

  it('should create the login component', () => {

    const fixture = TestBed.createComponent(LoginComponent);
    const component = fixture.componentInstance;

    expect(component).toBeTruthy();

  });

});
import { TestBed } from '@angular/core/testing';
import { FoodListComponent } from './food-list';

describe('FoodListComponent', () => {

  beforeEach(async () => {

    await TestBed.configureTestingModule({
      imports: [FoodListComponent]
    }).compileComponents();

  });

  it('should create the component', () => {

    const fixture = TestBed.createComponent(FoodListComponent);
    const component = fixture.componentInstance;

    expect(component).toBeTruthy();

  });

});
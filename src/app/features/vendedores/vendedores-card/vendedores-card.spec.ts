import { ComponentFixture, TestBed } from '@angular/core/testing';
import { VendedoresCard } from './vendedores-card';

describe('VendedoresCard', () => {
  let component: VendedoresCard;
  let fixture: ComponentFixture<VendedoresCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VendedoresCard],
    }).compileComponents();

    fixture = TestBed.createComponent(VendedoresCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

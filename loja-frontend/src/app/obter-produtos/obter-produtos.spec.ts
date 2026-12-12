import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ObterProdutos } from './obter-produtos';

describe('ObterProdutos', () => {
  let component: ObterProdutos;
  let fixture: ComponentFixture<ObterProdutos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ObterProdutos],
    }).compileComponents();

    fixture = TestBed.createComponent(ObterProdutos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

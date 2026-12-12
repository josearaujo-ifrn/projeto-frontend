import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PaginaInvalida } from './pagina-invalida';

describe('PaginaInvalida', () => {
  let component: PaginaInvalida;
  let fixture: ComponentFixture<PaginaInvalida>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaginaInvalida],
    }).compileComponents();

    fixture = TestBed.createComponent(PaginaInvalida);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

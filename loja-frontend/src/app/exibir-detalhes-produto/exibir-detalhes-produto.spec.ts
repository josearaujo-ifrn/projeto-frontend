import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ExibirDetalhesProduto } from './exibir-detalhes-produto';

describe('ExibirDetalhesProduto', () => {
  let component: ExibirDetalhesProduto;
  let fixture: ComponentFixture<ExibirDetalhesProduto>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExibirDetalhesProduto],
    }).compileComponents();

    fixture = TestBed.createComponent(ExibirDetalhesProduto);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

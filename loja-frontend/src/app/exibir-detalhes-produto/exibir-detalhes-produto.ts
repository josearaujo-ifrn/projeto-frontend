import { Component, inject, input, OnInit, signal } from '@angular/core';
import { Produto } from '../../../../loja-backend-i4m26/produto';
import { ComunicacaoBackEnd } from '../services/comunicacao-back-end';

@Component({
  imports: [],
  selector: 'app-exibir-detalhes-produto',
  styleUrl: './exibir-detalhes-produto.scss',
  templateUrl: './exibir-detalhes-produto.html',
})
export class ExibirDetalhesProduto implements OnInit {
  id = input.required<number>()
  protected readonly detalhes = signal<Produto>({} as Produto)
  #comunicacao_back_service = inject(ComunicacaoBackEnd)

  ngOnInit() {
    this.exibir_detalhes()
  }

  exibir_detalhes() {
    this.#comunicacao_back_service.obter_detalhes(this.id()).subscribe
    (resposta => {this.detalhes.set(resposta)})
  }

}
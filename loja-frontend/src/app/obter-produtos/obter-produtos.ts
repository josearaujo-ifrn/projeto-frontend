import { Component, inject, signal } from '@angular/core';
import { ComunicacaoBackEnd } from '../services/comunicacao-back-end';
import { Produto } from '../../../../loja-backend-i4m26/produto';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-obter-produtos',
  styleUrl: './obter-produtos.scss',
  templateUrl: './obter-produtos.html',
})
export class ObterProdutos {
    protected readonly comunicacao_backend_service = inject(ComunicacaoBackEnd)
    protected produtos = signal<Produto[]>([])

    constructor() {
      this.comunicacao_backend_service.obter_todos_produtos().subscribe
      (resposta => (this.produtos.set(resposta)))
    }
}
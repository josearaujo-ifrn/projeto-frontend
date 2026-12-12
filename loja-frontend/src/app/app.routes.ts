import { Routes } from '@angular/router';
import { ObterProdutos } from './obter-produtos/obter-produtos';
import { ExibirDetalhesProduto } from './exibir-detalhes-produto/exibir-detalhes-produto';
import { PaginaInvalida } from './pagina-invalida/pagina-invalida';

export const routes: Routes = [
    {path: 'produtos', component: ObterProdutos},
    {path: 'produtos/:id', component: ExibirDetalhesProduto},
    {path: '', redirectTo: '/produtos', pathMatch: 'full'},
    {path: '**', component: PaginaInvalida}
];
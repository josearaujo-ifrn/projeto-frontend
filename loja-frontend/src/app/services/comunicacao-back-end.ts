import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Produto } from '../../../../loja-backend-i4m26/produto';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})

export class ComunicacaoBackEnd {
    readonly url = 'http://localhost:3000'
    readonly #http = inject(HttpClient)

    obter_todos_produtos(): Observable<Produto[]> {
        return this.#http.get<Produto[]>(`${this.url}/produtos`)
    }

    // tava dando erro, tive que mudar de array pra Produto, ja que é so um produto por id
    obter_detalhes(id: number): Observable<Produto> {
        return this.#http.get<Produto>(`${this.url}/produtos/${id}`)
    }

}
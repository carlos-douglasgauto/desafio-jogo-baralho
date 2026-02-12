import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Card {
    code: string;
    value: string;
    suit: string;
    image: string;
}

export interface Player {
    name: string;
    hand: Card[];
    totalValue: number;
}

@Injectable({
  providedIn: 'root'
})
export class GameService {
  private apiUrl = 'http://localhost:56936/api/jogo'; // Adjust port if needed

  constructor(private http: HttpClient) { }

  createDeck(): Observable<{ deckId: string }> {
    return this.http.post<{ deckId: string }>(`${this.apiUrl}/criar-baralho`, {});
  }

  dealCards(deckId: string, numberOfPlayers: number): Observable<Player[]> {
    return this.http.get<Player[]>(`${this.apiUrl}/distribuir-cartas/${deckId}/${numberOfPlayers}`);
  }

  finishGame(deckId: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/finalizar-jogo/${deckId}`, {});
  }
}

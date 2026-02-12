import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GameService, Player } from '../services/game.service';

@Component({
  selector: 'app-game',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="game-container">
      <h1 class="game-title">Desafio Walace: Jogo de Baralho</h1>

      <div class="control-panel">
        <div *ngIf="!deckId" class="setup-view">
          <p class="setup-text">Comece um novo jogo criando um baralho.</p>
          <button (click)="createDeck()" class="btn-primary">Criar novo baralho</button>
        </div>

        <div *ngIf="deckId" class="action-view">
          <div class="deck-info">
             <span class="deck-id-label">Deck ID: {{ deckId }}</span>
             <button (click)="finishGame()" class="btn-reset">Finalizar jogo</button>
          </div>

          <div class="players-setup">
            <div class="input-group">
              <label class="input-label">Número de jogadores</label>
              <input type="number" [(ngModel)]="numPlayers" min="1" max="10" class="game-input">
            </div>
            <button (click)="dealCards()" [disabled]="!numPlayers || numPlayers < 1" class="btn-secondary">
              Distribuir cartas
            </button>
          </div>
        </div>
        
        <div *ngIf="message" class="status-message">
            {{ message }}
        </div>
      </div>

      <div *ngIf="players.length > 0" class="game-board">
        <div *ngFor="let player of players" class="player-hand-section">
          <div class="player-header">
            <div class="player-accent"></div>
            <h3 class="player-name">{{ player.name }}</h3>
            <span class="card-count">{{ player.hand.length }} cartas</span>
          </div>
          
          <div class="cards-row no-scrollbar">
            <div *ngFor="let card of player.hand" class="card-wrapper">
               <img [src]="card.image" [alt]="card.value + ' of ' + card.suit" class="playing-card">
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .game-container {
      width: 100%;
      margin: 0;
      padding: 3rem 1rem;
      display: flex;
      flex-direction: column;
      align-items: center;
      min-height: 100vh;
      background: transparent;
      color: white;
      font-family: 'Outfit', sans-serif;
      box-sizing: border-box;
    }

    .game-title {
      font-size: 2.5rem;
      font-weight: 800;
      margin-bottom: 2rem;
      background: linear-gradient(90deg, #a78bfa 0%, #ec4899 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      text-align: center;
    }

    .control-panel {
      background: rgba(255, 255, 255, 0.05);
      backdrop-filter: blur(12px);
      padding: 1.5rem;
      border-radius: 1rem;
      border: 1px solid rgba(255, 255, 255, 0.1);
      width: 100%;
      max-width: 600px;
      margin-bottom: 3rem;
    }

    .setup-view {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1rem;
    }

    .setup-text {
      color: #d1d5db;
      font-size: 1.125rem;
    }

    .action-view {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .deck-info {
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: rgba(0, 0, 0, 0.3);
      padding: 0.75rem 1rem;
      border-radius: 0.5rem;
    }

    .deck-id-label {
      font-family: monospace;
      color: #9ca3af;
      font-size: 0.875rem;
    }

    .btn-reset {
      background: transparent;
      color: #f87171;
      border: none;
      font-size: 0.875rem;
      cursor: pointer;
      transition: color 0.2s;
    }

    .btn-reset:hover {
      color: #ef4444;
      text-decoration: underline;
    }

    .players-setup {
      display: flex;
      gap: 0.75rem;
      align-items: flex-end;
    }

    .input-group {
      width: 120px;
    }

    .input-label {
      display: block;
      font-size: 0.875rem;
      margin-bottom: 0.25rem;
      color: #d1d5db;
      white-space: nowrap;
    }

    .game-input {
      width: 100%;
      background: rgba(55, 65, 81, 0.5);
      border: 1px solid rgba(75, 85, 99, 0.5);
      color: white;
      padding: 0.625rem;
      border-radius: 0.5rem;
      outline: none;
      box-sizing: border-box;
    }

    .btn-primary {
      background: linear-gradient(90deg, #7c3aed 0%, #db2777 100%);
      padding: 0.75rem 2rem;
      border-radius: 9999px;
      font-weight: 700;
      color: white;
      border: none;
      cursor: pointer;
      box-shadow: 0 4px 15px rgba(124, 58, 237, 0.4);
      transition: all 0.3s ease;
    }

    .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(124, 58, 237, 0.6);
    }

    .btn-secondary {
      flex: 1;
      background: rgba(75, 85, 99, 0.4);
      color: white;
      padding: 0.625rem 1.5rem;
      border-radius: 0.5rem;
      border: 1px solid rgba(255, 255, 255, 0.1);
      font-weight: 700;
      cursor: pointer;
      transition: all 0.2s;
      white-space: nowrap;
      height: 42px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .btn-secondary:hover:not(:disabled) {
      background: rgba(75, 85, 99, 0.6);
      border-color: rgba(255, 255, 255, 0.2);
    }

    .btn-secondary:disabled {
      opacity: 0.3;
      cursor: not-allowed;
    }

    .status-message {
      margin-top: 1rem;
      padding: 0.75rem;
      background: rgba(30, 58, 138, 0.4);
      color: #bfdbfe;
      border-radius: 0.375rem;
      border: 1px solid rgba(30, 58, 138, 0.5);
      font-size: 0.875rem;
    }

    .game-board {
      width: 100%;
      max-width: 1000px;
      display: flex;
      flex-direction: column;
      gap: 2rem;
    }

    .player-hand-section {
      background: rgba(31, 41, 55, 0.4);
      backdrop-filter: blur(8px);
      padding: 1.5rem;
      border-radius: 1.5rem;
      border: 1px solid rgba(255, 255, 255, 0.05);
    }

    .player-header {
      display: flex;
      align-items: center;
      gap: 1rem;
      margin-bottom: 1.5rem;
    }

    .player-accent {
      width: 4px;
      height: 24px;
      background: linear-gradient(to bottom, #7c3aed, #db2777);
      border-radius: 2px;
    }

    .player-name {
      font-size: 1.5rem;
      font-weight: 700;
      color: #ddd6fe;
      margin: 0;
    }

    .card-count {
      margin-left: auto;
      font-size: 0.75rem;
      color: #6b7280;
      text-transform: uppercase;
      letter-spacing: 0.1em;
    }

    .cards-row {
      display: flex;
      flex-direction: row;
      overflow-x: auto;
      gap: 1rem;
      padding-bottom: 0.5rem;
    }

    .no-scrollbar::-webkit-scrollbar {
      display: none;
    }
    .no-scrollbar {
      -ms-overflow-style: none;
      scrollbar-width: none;
    }

    .card-wrapper {
      flex: 0 0 auto;
      width: 80px;
      height: 112px;
      transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    .card-wrapper:hover {
      transform: translateY(-12px) rotate(2deg);
    }

    .playing-card {
      width: 100%;
      height: 100%;
      object-fit: contain;
      border-radius: 0.5rem;
      box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.3);
      border: 1px solid rgba(255, 255, 255, 0.1);
    }

    @media (min-width: 640px) {
      .card-wrapper {
        width: 100px;
        height: 140px;
      }
    }
  `]

})
export class GameComponent {
  deckId: string | null = null;
  numPlayers: number = 2;
  players: Player[] = [];
  message: string = '';

  constructor(private gameService: GameService) {}

  createDeck() {
    this.message = 'Criando deck...';
    this.gameService.createDeck().subscribe({
      next: (res) => {
        this.deckId = res.deckId;
        this.message = 'Deck criado! Pronto para jogar.';
        this.players = [];
      },
      error: (err) => {
        this.message = 'Erro ao criar deck: ' + err.message;
        console.error(err);
      }
    });
  }

  dealCards() {
    if (!this.deckId) return;
    this.message = `Distribuindo cartas para ${this.numPlayers} jogadores...`;
    
    this.gameService.dealCards(this.deckId, this.numPlayers).subscribe({
      next: (res) => {
        this.players = res;
        this.message = 'Cartas distribuídas!';
      },
      error: (err) => {
        this.message = 'Erro ao distribuir cartas: ' + err.message;
        console.error(err);
      }
    });
  }

  finishGame() {
    if (!this.deckId) return;
    this.gameService.finishGame(this.deckId).subscribe({
      next: () => {
         this.deckId = null;
         this.players = [];
         this.message = 'Jogo finalizado. Cartas devolvidas.';
      },
      error: (err) => console.error(err)
    });
  }
}

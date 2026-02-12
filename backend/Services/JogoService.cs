using JogoDeBaralho.Api;
using JogoDeBaralho.Models;

namespace JogoDeBaralho.Services
{
    public class JogoService
    {
        private readonly ApiClient _apiClient;

        public JogoService(ApiClient apiClient)
        {
            _apiClient = apiClient;
        }

        public async Task<string> CreateDeckAsync()
        {
            var response = await _apiClient.CreateNewDeckAsync();
            return response?.DeckId ?? string.Empty;
        }

        public async Task<List<Player>> DealCardsAsync(string deckId, int numberOfPlayers)
        {
            var players = new List<Player>();
            int cardsPerPlayer = 5;

            // Simple logic: draw all cards at once or one by one.
            // API allows drawing multiple. Let's draw enough for all players.
            // Wait, if 5 players, 25 cards.
            int totalCards = numberOfPlayers * cardsPerPlayer;
            
            var drawResponse = await _apiClient.DrawCardsAsync(deckId, totalCards);
            
            if (drawResponse == null || !drawResponse.Success)
            {
                 throw new Exception("Failed to draw cards from deck.");
            }

            var cards = drawResponse.Cards;
            
            for (int i = 0; i < numberOfPlayers; i++)
            {
                var player = new Player { Name = $"Player {i + 1}" };
                // Distribute cards in round-robin or chunks.
                // Prompt: "A quantidade de cartas distribuídas para cada jogador será de 5 cartas por jogador."
                // Chunks is easier: 0-4 for P1, 5-9 for P2, etc.
                if (cards.Count >= (i + 1) * cardsPerPlayer)
                {
                    var playerCards = cards.Skip(i * cardsPerPlayer).Take(cardsPerPlayer).ToList();
                    player.Hand = playerCards.Select(c => new Card 
                    { 
                        Code = c.Code, 
                        Value = c.Value, 
                        Suit = c.Suit,
                        Image = c.Image
                    }).ToList();
                    players.Add(player);
                }
            }
            
            return players;
        }
        
         public async Task<bool> FinishGameAsync(string deckId)
        {
            var response = await _apiClient.ReturnCardsAsync(deckId);
            return response?.Success ?? false;
        }
    }
}

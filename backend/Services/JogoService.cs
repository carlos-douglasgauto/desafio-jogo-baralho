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

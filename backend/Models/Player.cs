using System.Collections.Generic;

namespace JogoDeBaralho.Models
{
    public class Player
    {
        public string Name { get; set; }
        public List<Card> Hand { get; set; } = new List<Card>();
        public int TotalValue { get; set; } // Optional: for game logic
    }
}

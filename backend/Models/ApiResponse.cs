using System.Text.Json.Serialization;
using System.Collections.Generic;

namespace JogoDeBaralho.Models
{
    public class DeckApiResponse
    {
        [JsonPropertyName("success")]
        public bool Success { get; set; }

        [JsonPropertyName("deck_id")]
        public string DeckId { get; set; }

        [JsonPropertyName("shuffled")]
        public bool Shuffled { get; set; }

        [JsonPropertyName("remaining")]
        public int Remaining { get; set; }
    }

    public class DrawApiResponse
    {
        [JsonPropertyName("success")]
        public bool Success { get; set; }

        [JsonPropertyName("deck_id")]
        public string DeckId { get; set; }

        [JsonPropertyName("cards")]
        public List<CardApiResponse> Cards { get; set; }

        [JsonPropertyName("remaining")]
        public int Remaining { get; set; }
    }

    public class CardApiResponse
    {
        [JsonPropertyName("code")]
        public string Code { get; set; }

        [JsonPropertyName("image")]
        public string Image { get; set; }

        [JsonPropertyName("images")]
        public Dictionary<string, string> Images { get; set; }

        [JsonPropertyName("value")]
        public string Value { get; set; }

        [JsonPropertyName("suit")]
        public string Suit { get; set; }
    }
}

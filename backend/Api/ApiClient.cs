using System.Net.Http;
using System.Text.Json;
using System.Threading.Tasks;
using JogoDeBaralho.Models;
using Microsoft.Extensions.Logging;

namespace JogoDeBaralho.Api
{
    public class ApiClient
    {
        private readonly HttpClient _httpClient;
        private readonly ILogger<ApiClient> _logger;
        private const string BaseUrl = "https://deckofcardsapi.com/api/deck";

        public ApiClient(HttpClient httpClient, ILogger<ApiClient> logger)
        {
            _httpClient = httpClient;
            _logger = logger;
        }

        public async Task<DeckApiResponse?> CreateNewDeckAsync()
        {
            try
            {
                var response = await _httpClient.GetAsync($"{BaseUrl}/new/shuffle/?deck_count=1");
                response.EnsureSuccessStatusCode();
                var content = await response.Content.ReadAsStringAsync();
                return JsonSerializer.Deserialize<DeckApiResponse>(content);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error creating new deck");
                return null;
            }
        }

        public async Task<DrawApiResponse?> DrawCardsAsync(string deckId, int count)
        {
            try
            {
                var response = await _httpClient.GetAsync($"{BaseUrl}/{deckId}/draw/?count={count}");
                response.EnsureSuccessStatusCode();
                var content = await response.Content.ReadAsStringAsync();
                return JsonSerializer.Deserialize<DrawApiResponse>(content);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error drawing cards");
                return null;
            }
        }

        public async Task<DeckApiResponse?> ShuffleDeckAsync(string deckId)
        {
             try
            {
                var response = await _httpClient.GetAsync($"{BaseUrl}/{deckId}/shuffle/");
                response.EnsureSuccessStatusCode();
                var content = await response.Content.ReadAsStringAsync();
                return JsonSerializer.Deserialize<DeckApiResponse>(content);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error shuffling deck");
                return null;
            }
        }
        
        public async Task<DeckApiResponse?> ReturnCardsAsync(string deckId)
        {
             try
            {
                var response = await _httpClient.GetAsync($"{BaseUrl}/{deckId}/return/");
                response.EnsureSuccessStatusCode();
                var content = await response.Content.ReadAsStringAsync();
                return JsonSerializer.Deserialize<DeckApiResponse>(content);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error returning cards");
                return null;
            }
        }
    }
}

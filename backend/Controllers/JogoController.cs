using Microsoft.AspNetCore.Mvc;
using JogoDeBaralho.Models;
using JogoDeBaralho.Services;

namespace JogoDeBaralho.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class JogoController : ControllerBase
    {
        private readonly JogoService _jogoService;

        public JogoController(JogoService jogoService)
        {
            _jogoService = jogoService;
        }

        [HttpPost("criar-baralho")]
        public async Task<IActionResult> CriarBaralho()
        {
            var deckId = await _jogoService.CreateDeckAsync();
            if (string.IsNullOrEmpty(deckId))
            {
                return BadRequest("Falha ao criar baralho.");
            }
            return Ok(new { deckId });
        }

        [HttpGet("distribuir-cartas/{deckId}/{quantidadeJogadores}")]
        public async Task<IActionResult> DistribuirCartas(string deckId, int quantidadeJogadores)
        {
            if (quantidadeJogadores <= 0)
                return BadRequest("Número de jogadores deve ser maior que zero.");

            try 
            {
                var players = await _jogoService.DealCardsAsync(deckId, quantidadeJogadores);
                return Ok(players);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        
         [HttpPost("finalizar-jogo/{deckId}")]
        public async Task<IActionResult> FinalizarJogo(string deckId)
        {
            var success = await _jogoService.FinishGameAsync(deckId);
            if (!success)
            {
                return BadRequest("Falha ao finalizar jogo.");
            }
            return Ok(new { message = "Jogo finalizado e cartas retornadas ao baralho." });
        }
    }
}

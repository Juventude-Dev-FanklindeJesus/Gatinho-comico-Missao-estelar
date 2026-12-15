# Gatinho Cósmico — Missão Estelar 🚀🐱

Um jogo 2D de plataforma feito com **HTML, CSS e JavaScript puro**, pensado para computador e celular. O jogador escolhe seu gatinho, personaliza a cor do personagem e da nave, atravessa quatro mundos e precisa recolher todas as estrelas para abrir o portal de cada fase.

## Como jogar

### Computador
- **← / →**: mover para a esquerda e para a direita.
- **↑** ou **Espaço**: pular.
- **↓**: agachar para passar por baixo dos lasers.
- **Esc** ou **P**: pausar.

### Celular
Use os botões que aparecem abaixo do jogo: esquerda, direita, pular e agachar. Segure os botões de movimento para caminhar.

## As quatro missões

1. **Hangar Nebulosa** — reative o farol espacial e aprenda a desviar de pedras e lasers.
2. **Cinturão de Asteroides** — atravesse crateras e um campo de asteroides.
3. **Planeta dos Cristais** — recupere a energia do planeta desviando de espinhos e lasers.
4. **Túnel da Larva Cósmica** — fase final mais longa: fuja da larva e alcance o portal da galáxia.

**Atenção:** todas as estrelas da fase são obrigatórias. O portal permanece fechado enquanto faltar alguma. Volte pelo cenário para procurar as estrelas que não foram recolhidas.

## Personalização

- 4 personagens: Astro, Luna, Pixel e Zig.
- 3 naves: Clássica, Cometa e Disco.
- 12 cores para o gatinho e 12 cores para a nave.
- Configurações e progresso salvos localmente no navegador (`localStorage`).

## Estrutura

```text
gatinho-cosmico-novo/
├── index.html
├── style.css
├── script.js
├── README.md
└── arquivos/
    └── imagens/
        ├── logo.svg
        ├── gato-astronauta.svg
        ├── gato-luna.svg
        ├── gato-robo.svg
        ├── gato-alien.svg
        ├── nave-classica.svg
        ├── nave-cometa.svg
        └── nave-disco.svg
```

## Executar localmente

Basta abrir `index.html` em um navegador moderno. Para uma experiência local mais previsível, também pode usar a extensão Live Server do VS Code.

## Publicar no GitHub Pages

1. Envie **o conteúdo desta pasta** para a raiz do repositório (não envie apenas o ZIP e não coloque os arquivos dentro de outra pasta).
2. Em **Settings → Pages**, selecione `Deploy from a branch`, branch `main` e pasta `/(root)`.
3. Aguarde a publicação do GitHub Pages.

## Publicar no Vercel

1. Importe o repositório no Vercel.
2. Framework Preset: **Other**.
3. Root Directory: `./`.
4. Não precisa de comando de build; o projeto é estático.
5. O arquivo de entrada é `index.html`.

## Observações técnicas

- O cenário, os obstáculos, os efeitos, as estrelas e os personagens durante a partida são desenhados com Canvas.
- As artes em SVG dentro de `arquivos/imagens/` são usadas nas telas de apresentação e personalização.
- Não existem dependências de npm ou etapa de compilação.

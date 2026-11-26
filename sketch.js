const r = require("raylib");

function setup() {
  const WIDTH = 500;
  const HEIGHT = 500;
  const FPS = 50;

  r.InitWindow(WIDTH, HEIGHT, "random pattern generator");
  r.SetTargetFPS(FPS);

  const tiles = [
    {
      rect: {
        x: 0, y: 0, width: WIDTH / 2, height: HEIGHT / 2
      },
      color: r.YELLOW
    },
    {
      rect: {
        x: WIDTH / 2, y: 0, width: WIDTH / 2, height: HEIGHT / 2
      },
      color: r.BLACK
    },
    {
      rect: {
        x: 0, y: HEIGHT / 2, width: WIDTH / 2, height: HEIGHT / 2
      },
      color: r.PINK
    },
    {
      rect: {
        x: WIDTH / 2, y: HEIGHT / 2, width: WIDTH / 2, height: HEIGHT / 2
      },
      color: r.GOLD
    }
  ]

  const gap = 10;

  return { tiles, gap };

}

function update() {

}

const drawTile = function (tile, gap) {
  const x = tile.rect.x + gap / 2;
  const y = tile.rect.y + gap / 2;

  const width = tile.rect.width - gap;
  const height = tile.rect.height - gap;

  r.DrawRectangle(x, y, width, height, tile.color);

}

function draw(world) {
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  const { tiles, gap } = world;

  for (const tile of tiles) {
    drawTile(tile, gap);
  }

  r.EndDrawing();
}

function running() {
  return !r.WindowShouldClose();
}

function teardown() {
  r.CloseWindow();
}

module.exports = {
  setup,
  update,
  draw,
  running,
  teardown,
};
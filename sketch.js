const r = require("raylib");

const breakHorizontally = function (tile, colorPalatte) {
  const horizontalTiles = [];

  for (let i = 0; i < 2; i++) {
    const horizontalTile = {
      x: tile.x,
      y: tile.y + ((tile.height / 2) * i),
      width: tile.width,
      height: tile.height / 2,
      color: colorPalatte[Math.floor(Math.random() * 5)]
    }
    horizontalTiles.push(horizontalTile);
  }

  return horizontalTiles;
}

const breakVertically = function (tile, colorPalatte) {
  const veritcalTiles = [];

  for (let i = 0; i < 2; i++) {
    const verticalTile = {
      x: tile.x + ((tile.width / 2) * i),
      y: tile.y,
      width: tile.width / 2,
      height: tile.height,
      color: colorPalatte[Math.floor(Math.random() * 5)]
    }
    veritcalTiles.push(verticalTile);
  }

  return veritcalTiles;
}
const generateTiles = function (tiles, currentTile, depth, colorPalatte) {
  if (depth < 1) {
    tiles.push(currentTile);
    return tiles;
  }

  const verticalBreak = Math.random() < 0.5;
  const horizontalBreak = Math.random() < 0.5;

  if (!(horizontalBreak || verticalBreak)) {
    tiles.push(currentTile);
    return tiles;
  }

  let tilesToPush = [];

  if (verticalBreak) {
    tilesToPush.push(...breakVertically(currentTile, colorPalatte));
  }

  if (horizontalBreak) {
    if (tilesToPush.length === 0) {
      tilesToPush.push(...breakHorizontally(currentTile, colorPalatte));
    }
    else {
      const temp = [];
      for (const tile of tilesToPush) {
        temp.push(...breakHorizontally(tile, colorPalatte))
      }
      tilesToPush = temp;
    }
  }

  for (const tile of tilesToPush) {
    generateTiles(tiles, tile, depth - 1, colorPalatte);
  }

  return tiles;
};

function setup() {
  const WIDTH = 512;
  const HEIGHT = 512;
  const FPS = 50;

  r.InitWindow(WIDTH, HEIGHT, "random pattern generator");
  r.SetTargetFPS(FPS);

  const colorPalatte = {
    0: r.BLACK,
    1: r.BLUE,
    2: r.GOLD,
    3: r.PINK,
    4: r.ORANGE,
  };

  const initialTile = {
    x: 0,
    y: 0,
    width: WIDTH,
    height: HEIGHT,
    color: r.YELLOW
  }

  let tiles = [];
  tiles = generateTiles(tiles, initialTile, 4, colorPalatte);

  const pattern = {
    tiles,
    gap: 0,
    initialTile,
  }

  return { pattern, colorPalatte };
}

function update({ pattern, colorPalatte }) {
  if (r.IsKeyPressed(r.KEY_SPACE)) {
    pattern.tiles = [];
    pattern.tiles = generateTiles(pattern.tiles, pattern.initialTile, 4, colorPalatte);
  }
}

const drawTile = function (tile, gap) {
  const x = tile.x + gap / 2;
  const y = tile.y + gap / 2;

  const width = tile.width - gap;
  const height = tile.height - gap;

  r.DrawRectangle(x, y, width, height, tile.color);

}

function draw(world) {
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  const { pattern } = world;

  for (const tile of pattern.tiles) {
    drawTile(tile, pattern.gap);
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
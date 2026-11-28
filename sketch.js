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
};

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

const breakTile = function (currentTile, horizontalBreak, verticalBreak, colorPalatte) {
  let patternTiles = [];

  if (verticalBreak) {
    patternTiles.push(...breakVertically(currentTile, colorPalatte));
  }

  if (horizontalBreak) {
    if (patternTiles.length > 0) {
      const horizontalTiles = [];

      for (const tile of patternTiles) {
        horizontalTiles.push(...breakHorizontally(tile, colorPalatte));
      }

      patternTiles = horizontalTiles;
    }
    else {
      patternTiles.push(...breakHorizontally(currentTile, colorPalatte));
    }
  }

  return patternTiles;
}

const generatePattern = function (pattern, currentTile, depth) {
  if (depth < 1) {
    pattern.tiles.push(currentTile);
    return pattern;
  }

  const verticalBreak = Math.random() < 0.3;
  const horizontalBreak = Math.random() < 0.5;

  if (!(horizontalBreak || verticalBreak)) {
    return generatePattern(pattern, currentTile, depth - 1)
  }

  const patternTiles = breakTile(currentTile, horizontalBreak, verticalBreak, pattern.colorPalatte);

  for (const tile of patternTiles) {
    generatePattern(pattern, tile, depth - 1);
  }

  return pattern;
};

function setup() {
  const WIDTH = 512;
  const HEIGHT = 512;
  const FPS = 50;

  r.InitWindow(WIDTH, HEIGHT, "random pattern generator");
  r.SetTargetFPS(FPS);

  const colorPalatte = {
    0: r.RED,
    1: r.YELLOW,
    2: r.BLUE,
    3: r.WHITE,
    4: r.GRAY,
  };

  const initialTile = {
    x: 0,
    y: 0,
    width: WIDTH,
    height: HEIGHT,
    color: r.YELLOW
  }

  const pattern = {
    tiles: [],
    colorPalatte,
  }

  const depth = 3;
  const gap = 2;

  generatePattern(pattern, initialTile, depth);

  return { pattern, depth, initialTile, gap };
}

function update({ pattern, initialTile, depth }) {
  if (r.IsKeyPressed(r.KEY_SPACE)) {
    pattern.tiles = [];
    pattern = generatePattern(pattern, initialTile, depth);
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
  r.ClearBackground(r.BLACK);

  const { pattern, gap } = world;

  for (const tile of pattern.tiles) {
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
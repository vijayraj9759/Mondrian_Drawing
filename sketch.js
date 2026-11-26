const r = require("raylib");

function setup() {
  const WIDTH = 500;
  const HEIGHT = 500;
  const FPS = 50;

  r.InitWindow(WIDTH, HEIGHT, "random pattern generator");
  r.SetTargetFPS(FPS);

  const rectangle1 = {
    rect: {
      x: 0, y: 0, width: WIDTH / 2, height: HEIGHT
    },
    color: r.YELLOW
  }

  const rectangle2 = {
    rect: {
      x: WIDTH / 2, y: 0, width: WIDTH / 2, height: HEIGHT
    },
    color: r.YELLOW
  }

  return { rectangle1, rectangle2 };

}

function update() {

}

function draw(world) {
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  const { rectangle1, rectangle2 } = world;

  r.DrawRectangleRec(rectangle1.rect, rectangle1.color);
  r.DrawRectangleRec(rectangle2.rect, rectangle2.color);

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
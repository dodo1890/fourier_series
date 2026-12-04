const r = require("raylib");
const w = require("./wave");
const o = require("./orbiter");
const p = require("./projector");

function running() {
    return !r.WindowShouldClose();
}

function createWorld() {
    const world = {};
    world.screenDimensions = { width: 1500, height: 1000, FPS: 60 };
    world.center = { x: 150, y: 500 };
    world.orbitRadius = 130;
    world.waveX = 400;
    world.wavePoints = [];

    world.orbitConfig = {
        count: 7,
        initialRadius: 130 / 3,
        radiusDecrement: 20,
        initialSpeed: 1,
    };
    world.horizontalProjector = {
        start: { x: 0, y: 0 },
        end: { x: 0, y: 0 },
    };

    world.orbiters = o.createOrbiters(world);

    initializeWindow(world.screenDimensions);
    return world;
}

function setup() {
    return createWorld();
}

function initializeWindow(dimensions) {
    const { width, height, FPS } = dimensions;

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(width, height, "fourier series");
    r.SetTargetFPS(FPS);
}

function update(world) {
    if (!r.IsKeyDown(r.KEY_SPACE)) {
        const dt = r.GetFrameTime();

        o.updateOrbiters(world, dt);
        p.updateProjectors(world);
        w.updateWave(world);
    }
}

function draw(world) {
    const { center, orbitRadius, orbiters, wavePoints } = world;

    r.BeginDrawing();
    r.ClearBackground(r.BLACK);

    r.DrawCircleLines(center.x, center.y, orbitRadius, r.GRAY);

    o.drawOrbiters(orbiters);
    p.drawProjector(world);
    // w.drawWavePoints(wavePoints);
    w.drawPath(wavePoints);

    r.EndDrawing();
}

function teardown() {
    r.CloseWindow();
}

module.exports = {
    running,
    setup,
    update,
    draw,
    teardown,
};

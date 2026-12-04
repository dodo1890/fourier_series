const r = require("raylib");
const c = require("./configs");
const cir = require("./circles");

const running = function () {
    return !r.WindowShouldClose();
};

const setup = function () {
    const { WIDTH, HEIGHT, FPS } = c.screen;

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(WIDTH, HEIGHT, "fourier series");
    r.SetTargetFPS(FPS);

    const world = {
        screen: c.screen,
        orbitConfig: { ...c.orbitConfig },
        circle: { ...c.circle },
        refLine: { ...c.refLine },
        projecterLine: { ...c.projecterLine },
        angle: c.angle,
        orbiters: [...c.orbiters],
        wavePoints: c.wavePoints,
    };
    return world;
};

const update = (world) => {
    cir.updateRef(world);
    cir.updateProjector(world);
    cir.createWavePoints(world);
    cir.updateOrbiter(world);
};

const draw = function (world) {
    r.BeginDrawing();
    r.ClearBackground(r.BLACK);
    cir.drawCircles(world.circle);
    // r.DrawLineV(world.refLine.start, world.refLine.end, r.WHITE);
    // r.DrawLineV(world.projecterLine.start, world.projecterLine.end, r.WHITE);
    // cir.drawRefPoint(world.refLine.end);
    // cir.drawSine(world.wavePoints);
    cir.drawOrbiters(world.orbiters);
    r.EndDrawing();
};

const teardown = function () {
    r.CloseWindow();
};

module.exports = { running, setup, update, draw, teardown };

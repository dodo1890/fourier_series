const r = require("raylib");
const c = require("./configs");
const {
    drawCircles,
    drawRefPoint,
    updateRef,
    updateProjector,
    createWavePoints,
    drawSine,
} = require("./circles");

const running = function () {
    return !r.WindowShouldClose();
};

const setup = function () {
    const { WIDTH, HEIGHT, FPS } = c.screen;

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(WIDTH, HEIGHT, "fur");
    r.SetTargetFPS(FPS);

    const world = {
        screen: c.screen,
        circle: { ...c.circle },
        refLine: { ...c.refLine },
        projecterLine: { ...c.projecterLine },
        angle: c.angle,
        wavePoints: c.wavePoints,
    };
    return world;
};

const update = (world) => {
    updateRef(world);
    updateProjector(world);
    createWavePoints(world);
};

const draw = function (world) {
    r.BeginDrawing();
    r.ClearBackground(r.BLACK);
    drawCircles(world.circle);
    r.DrawLineV(world.refLine.start, world.refLine.end, r.WHITE);
    r.DrawLineV(world.projecterLine.start, world.projecterLine.end, r.WHITE);
    drawRefPoint(world.refLine.end);
    drawSine(world.wavePoints);
    r.EndDrawing();
};

const teardown = function () {
    r.CloseWindow();
};

module.exports = { running, setup, update, draw, teardown };

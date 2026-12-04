const r = require("raylib");
const cir = require("./circles");

const screen = {
    WIDTH: 1500,
    HEIGHT: 1000,
    FPS: 60,
};

const circle = { x: 200, y: 500, r: 150 };

const orbitConfig = {
    count: 7,
    r: 100,
    radiusDecriment: 20,
    initialSpeed: 2,
};
const orbiters = cir.createOrbiters(orbitConfig);

const refLine = {
    start: { x: circle.x, y: circle.y },
    end: { x: circle.x + circle.r, y: circle.y },
};

const projecterLine = {
    start: refLine.end,
    end: { x: 500, y: circle.y },
};

const wavePoints = [];

const angle = 0;

module.exports = {
    screen,
    circle,
    refLine,
    angle,
    projecterLine,
    wavePoints,
    orbiters,
};

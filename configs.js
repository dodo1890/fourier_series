const r = require("raylib");
const c = require("./circles");

const screen = {
    WIDTH: 1504,
    HEIGHT: 512,
    FPS: 60,
};

const circle = { x: 256, y: 256, r: 200 };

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
};

const r = require("raylib");

const drawCircles = (circle) => {
    r.DrawCircleLines(circle.x, circle.y, circle.r, r.WHITE);
};

const drawRefPoint = (point) => r.DrawCircleV(point, 5, r.RED);

const updateRef = (world) => {
    const { circle, refLine } = world;
    const rad = world.angle * (Math.PI / 180);
    world.angle += -1;
    refLine.end.x = circle.x + Math.cos(rad) * circle.r;
    refLine.end.y = circle.y + Math.sin(rad) * circle.r;
};

const updateProjector = ({ projecterLine, refLine }) => {
    projecterLine.end.x++;
    projecterLine.end.y = refLine.end.y;
};

const createWavePoints = ({ projecterLine, wavePoints }) => {
    const { x, y } = projecterLine.end;
    wavePoints.push({ x, y });
};

const drawSine = (wavePoints) => {
    wavePoints.map((point) => {
        r.DrawCircleV(point, 4, r.YELLOW);
    });
};

module.exports = {
    drawCircles,
    drawRefPoint,
    updateRef,
    updateProjector,
    createWavePoints,
    drawSine,
};

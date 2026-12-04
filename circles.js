const r = require("raylib");
const { angle, circle, orbiters } = require("./configs");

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

const updateCircle2Pos = ({ refLine, circle2 }) => {
    circle2.x = refLine.end.x;
    circle2.y = refLine.end.y;
};

const createOrbiters = (orbitConfig) => {
    const orbiters = [];
    for (let i = 0; i < orbitConfig.count; i++) {
        orbiters.push({
            r: orbitConfig.r - i * orbitConfig.radiusDecriment,
            speed: orbitConfig.initialSpeed * i + 1,
            angle: 0,
            x: 0,
            y: 0,
        });
    }
    return orbiters;
};

const updateNextOrbiter = (orbit, x, y, radius) => {
    orbit.angle += orbit.speed;
    const rad = orbit.angle * (Math.PI / 180);
    orbit.x = x + radius * Math.cos(rad);
    orbit.y = y + radius * Math.sin(rad);
};

const updateOrbiter = ({ circle, orbiters }) => {
    let parentX = circle.x;
    let parentY = circle.y;
    let parentRadius = circle.r;

    for (const orbit of orbiters) {
        updateNextOrbiter(orbit, parentX, parentY, parentRadius);
        parentX = orbit.x;
        parentY = orbit.y;
        parentRadius = orbit.r;
    }
};

const drawOrbiters = (orbiters) => {
    orbiters.map((orbit) =>
        r.DrawCircleLines(orbit.x, orbit.y, orbit.r, r.WHITE),
    );
};

module.exports = {
    drawCircles,
    drawRefPoint,
    updateRef,
    updateProjector,
    createWavePoints,
    drawSine,
    updateCircle2Pos,
    createOrbiters,
    updateOrbiter,
    drawOrbiters,
};

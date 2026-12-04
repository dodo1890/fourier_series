const r = require("raylib");

function createOrbiters(world) {
    const { orbitConfig } = world;
    const orbiters = [];

    for (let i = 0; i < orbitConfig.count; i++) {
        const harmonic = 2 * i + 1;

        orbiters.push({
            r: orbitConfig.initialRadius / harmonic,
            speed: orbitConfig.initialSpeed * harmonic,
            angle: 0,
            x: 0,
            y: 0,
        });
    }

    return orbiters;
}

function updateNextOrbit(orbiter, parentX, parentY, parentRadius, dt) {
    orbiter.angle += orbiter.speed * dt;
    orbiter.x = parentX + Math.cos(orbiter.angle) * parentRadius;
    orbiter.y = parentY + Math.sin(orbiter.angle) * parentRadius;
}

function updateOrbiters(world, dt) {
    let parentX = world.center.x;
    let parentY = world.center.y;
    let parentRadius = world.orbitRadius;

    for (const orbiter of world.orbiters) {
        updateNextOrbit(orbiter, parentX, parentY, parentRadius, dt);
        parentX = orbiter.x;
        parentY = orbiter.y;
        parentRadius = orbiter.r;
    }
}

function drawOrbiters(orbiters) {
    orbiters.map((orbit) =>
        r.DrawCircleLines(orbit.x, orbit.y, orbit.r, r.WHITE),
    );
}

module.exports = {
    createOrbiters,
    updateNextOrbit,
    updateOrbiters,
    drawOrbiters,
};

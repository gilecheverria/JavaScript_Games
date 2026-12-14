// Global variable so it can be accessed from the HTML
var Example = Example || {};

Example.car = function() {
    const Engine = Matter.Engine;
    const Render = Matter.Render;
    const Runner = Matter.Runner;
    const Composites = Matter.Composites;
    const MouseConstraint = Matter.MouseConstraint;
    const Mouse = Matter.Mouse;
    const Composite = Matter.Composite;
    const Bodies = Matter.Bodies;

    // create engine
    const engine = Engine.create();
    const world = engine.world;

    // create renderer
    const render = Render.create({
        element: document.body,
        engine: engine,
        options: {
            width: 800,
            height: 600,
            showAngleIndicator: true,
            showCollisions: true,
            wireframes: false
        }
    });

    Render.run(render);

    // create runner
    const runner = Runner.create();
    Runner.run(runner, engine);

    // add bodies
    Composite.add(world, [
        // walls
        Bodies.rectangle(400, 0, 800, 50, {
            render: { fillStyle: '#00ffff'},
            isStatic: true }),
        Bodies.rectangle(400, 600, 800, 50, {
            render: { fillStyle: '#00ffff'},
            isStatic: true }),
        Bodies.rectangle(800, 300, 50, 600, {
            render: { fillStyle: '#00ffff'},
            isStatic: true }),
        Bodies.rectangle(0, 300, 50, 600, {
            render: { fillStyle: '#00ffff'},
            isStatic: true })
    ]);

    // see car function defined later in this file
    let scale = 0.6;
    Composite.add(world, Example.car.car(150, 100, 150 * scale, 30 * scale, 40 * scale));

    scale = 0.8;
    Composite.add(world, Example.car.car(350, 300, 150 * scale, 30 * scale, 30 * scale));

    Composite.add(world, [
        Bodies.rectangle(200, 150, 400, 20, { isStatic: true, angle: Math.PI * 0.06,
            render: { fillStyle: '#060a19',
                strokeStyle: '#ffffff',
                sprite: {
                    xScale: 400 * 0.015,
                    yScale: 20 * 0.015,
                    texture: '../../05_Platformer/assets/sprites/box.png'
                },
            },
        }),
        Bodies.rectangle(500, 350, 650, 20, { isStatic: true, angle: -Math.PI * 0.06,
            render: { fillStyle: '#060a19',
                strokeStyle: '#ffffff',
                sprite: {
                    xScale: 650 * 0.015,
                    yScale: 20 * 0.015,
                    texture: '../../05_Platformer/assets/sprites/box.png'
                },
            },
        }),
        Bodies.rectangle(300, 560, 600, 20, { isStatic: true, angle: Math.PI * 0.04,
            render: { fillStyle: '#060a19',
                strokeStyle: '#ffffff',
                sprite: {
                    xScale: 600 * 0.015,
                    yScale: 20 * 0.015,
                    texture: '../../05_Platformer/assets/sprites/box.png'
                },
            },
        }),
    ]);

    // add mouse control
    const mouse = Mouse.create(render.canvas);
    const mouseConstraint = MouseConstraint.create(engine, {
            mouse: mouse,
            constraint: {
                stiffness: 0.2,
                render: {
                    visible: false
                }
            }
        });

    Composite.add(world, mouseConstraint);

    // keep the mouse in sync with rendering
    render.mouse = mouse;

    // fit the render viewport to the scene
    Render.lookAt(render, {
        min: { x: 0, y: 0 },
        max: { x: 800, y: 600 }
    });

    // context for MatterTools.Demo
    return {
        engine: engine,
        runner: runner,
        render: render,
        canvas: render.canvas,
        stop: function() {
            Matter.Render.stop(render);
            Matter.Runner.stop(runner);
        }
    };
};

Example.car.title = 'Car';
Example.car.for = '>=0.14.2';

const spriteScale = 0.025;

/**
* Creates a composite with simple car setup of bodies and constraints.
* @method car
* @param {number} xx
* @param {number} yy
* @param {number} width
* @param {number} height
* @param {number} wheelSize
* @return {composite} A new composite car body
*/
Example.car.car = function(xx, yy, width, height, wheelSize) {
    const Body = Matter.Body;
    const Bodies = Matter.Bodies;
    const Composite = Matter.Composite;
    const Constraint = Matter.Constraint;

    const group = Body.nextGroup(true);
    const wheelBase = 20;
    const wheelAOffset = -width * 0.5 + wheelBase;
    const wheelBOffset = width * 0.5 - wheelBase;
    const wheelCOffset = 0;
    const wheelYOffset = 0;

    const partA = Bodies.rectangle(xx, yy, width, height);
    const partB = Bodies.rectangle(xx, yy, height, width);


    const car = Composite.create({ label: 'Car' }),
    /*
        body = Bodies.rectangle(xx, yy, width, height, {
            collisionFilter: {
                group: group
            },
            chamfer: {
                radius: height * 0.5
            },
            density: 0.0002
        });
    */
        body = Body.create({parts: [partA, partB],
            collisionFilter: {
                group: group
            },
            chamfer: {
                radius: height * 0.5
            },
            density: 0.0002
                            });

    const wheelA = Bodies.circle(xx + wheelAOffset, yy + wheelYOffset, wheelSize,
        {
            collisionFilter: {
                group: group
            },
            render: {
                strokeStyle: '#ffffff',
                sprite: {
                    xScale: spriteScale,
                    yScale: spriteScale,
                    texture: '../../05_Platformer/assets/sprites/tennis_ball.png'
                },
            },
            friction: 0.8
        });

    const wheelB = Bodies.circle(xx + wheelBOffset, yy + wheelYOffset, wheelSize,
        {
            collisionFilter: {
                group: group
            },
            render: {
                strokeStyle: '#ffffff',
                sprite: {
                    xScale: spriteScale,
                    yScale: spriteScale,
                    texture: '../../05_Platformer/assets/sprites/tennis_ball.png'
                },
            },
            friction: 0.8
        });

    const wheelC = Bodies.circle(xx + wheelCOffset, yy + wheelAOffset, wheelSize, {
        collisionFilter: {
            group: group
        },
            render: {
                strokeStyle: '#ffffff',
                sprite: {
                    xScale: spriteScale,
                    yScale: spriteScale,
                    texture: '../../05_Platformer/assets/sprites/tennis_ball.png'
                },
            },
        friction: 0.8
    });

    const wheelD = Bodies.circle(xx + wheelCOffset, yy + wheelBOffset, wheelSize, {
        collisionFilter: {
            group: group
        },
            render: {
                strokeStyle: '#ffffff',
                sprite: {
                    xScale: spriteScale,
                    yScale: spriteScale,
                    texture: '../../05_Platformer/assets/sprites/tennis_ball.png'
                },
            },
        friction: 0.8
    });

    const axelA = Constraint.create({
        bodyB: body,
        pointB: { x: wheelAOffset, y: wheelYOffset },
        bodyA: wheelA,
        stiffness: 1,
        length: 0
    });

    const axelB = Constraint.create({
        bodyB: body,
        pointB: { x: wheelBOffset, y: wheelYOffset },
        bodyA: wheelB,
        stiffness: 1,
        length: 0
    });

    const axelC = Constraint.create({
        bodyB: body,
        pointB: { x: wheelCOffset, y: wheelAOffset },
        bodyA: wheelC,
        stiffness: 1,
        length: 0
    });

    const axelD = Constraint.create({
        bodyB: body,
        pointB: { x: wheelCOffset, y: wheelBOffset },
        bodyA: wheelD,
        stiffness: 1,
        length: 0
    });

    Composite.addBody(car, body);
    Composite.addBody(car, wheelA);
    Composite.addBody(car, wheelB);
    Composite.addBody(car, wheelC);
    Composite.addBody(car, wheelD);
    Composite.addConstraint(car, axelA);
    Composite.addConstraint(car, axelB);
    Composite.addConstraint(car, axelC);
    Composite.addConstraint(car, axelD);

    return car;
};

if (typeof module !== 'undefined') {
    module.exports = Example.car;
}

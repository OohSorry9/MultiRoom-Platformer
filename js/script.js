const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
canvas.width = 64 * 16
canvas.height = 64 * 9


const player = new Player({
    collisionBlocks,
    imageSrc: "./assets/king/idle.png",
    frameRate: 11,
    animations: {
        idleRight: {
            frameRate: 11,
            frameBuffer: 5,
            loop: true,
            imageSrc: "./assets/king/idle.png"
        },
        idleLeft: {
            frameRate: 11,
            frameBuffer: 5,
            loop: true,
            imageSrc: "./assets/king/idleLeft.png"
        },
        runRight: {
            frameRate: 8,
            frameBuffer: 5,
            loop: true,
            imageSrc: "./assets/king/runRight.png"
        },
        runLeft: {
            frameRate: 8,
            frameBuffer: 5,
            loop: true,
            imageSrc: "./assets/king/runLeft.png"
        },
        enterDoor:{
            frameRate: 8,
            frameBuffer: 5,
            loop: false,
            imageSrc: "./assets/king/enterDoor.png"
        }
                
    }
})
const backgroundLevel1 = new Sprite({
    position: {
        x: 0,
        y: 0
    },
    imageSrc: "./assets/backgroundLevel1.png",
})

const doors = [
    new Sprite({
        position: {
            x: 750,
            y: 270
        },
        imageSrc: "./assets/doorOpen.png",
        frameRate: 5,
        loop: false,
        autoplay: false
    })
]

function animate() {
    requestAnimationFrame(animate);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    backgroundLevel1.draw()
    player.handleInput()
            doors.forEach((door) =>{
        door.draw()
    // player.debugHitbox()
    player.update();
    // collisionBlocks.forEach((block) =>{
    //     // block.draw()
    // })
    console.log(calcDistance(player,doors[0]))
    })
}

animate()
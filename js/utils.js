Array.prototype.parse2D = function (){
    const rows = []
    for(let i = 0; i< this.length; i+= 16){
        rows.push(this.slice(i, i + 16))
    }
    return rows
}

const calcDistance = (obj1, obj2) => {
    const obj1CenterX = obj1.position.x + obj1.width / 2;
    const obj1CenterY = obj1.position.y + obj1.height / 2;

    const obj2CenterX = obj2.position.x + obj2.width / 2;
    const obj2CenterY = obj2.position.y + obj2.height / 2;

    return Math.hypot(
        obj2CenterX - obj1CenterX,
        obj2CenterY - obj1CenterY
    );
}
const collisionBlocks = []

const parsedCollisions = collisionsLevel1.parse2D()
parsedCollisions.forEach((row,y) =>{
    row.forEach((symbol, x) =>{
        if(symbol === 292){
            collisionBlocks.push(
                new CollisionBlock({
                    position: {
                        x: x * 64,
                        y: y *64
                    }
                })
            )
        }})
})

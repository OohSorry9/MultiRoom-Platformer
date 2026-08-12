Array.prototype.parse2D = function (){
    const rows = []
    for(let i = 0; i< this.length; i+= 16){
        rows.push(this.slice(i, i + 16))
    }
    return rows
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

class Player extends Sprite {
    constructor({
        collisionBlocks = [], imageSrc, frameRate, animations}){
        super({imageSrc, frameRate, animations})
        this.position = {
            x: 200,
            y: 200,
        }
        this.velocity = {
            x: 0,
            y: 0
        }
        this.gravity = 1
        this.sides = {
            bottom: this.position.y + this.height,
            top: this.position.y,
            left: this.position.x,
            right: this.position.x + this.width
        }

        this.jumpHeight = 15;
        this.moveSpeed = 5;

        this.collisionBlocks = collisionBlocks
        this.hitbox = {
            position: {
                x: 0,
                y: 0,
            }
        }

    }
    updateHitbox(){
                this.hitbox = {
            position: {
                x: this.position.x + 55,
                y: this.position.y + 35,
            },
                width: 50,
                height: 50
            
        }
    }
    debugHitbox(){
            ctx.fillStyle = "red"
        ctx.fillRect(
            this.position.x,
            this.position.y,
            this.width,
            this.height
        )
    }

    update() {
        // ctx.fillStyle = "rgba(0,0,255, 0.5)"
        // ctx.fillRect(this.position.x,this.position.y, this.width,this.height)
        this.position.x += this.velocity.x
        this.updateHitbox()
        this.checkHorizontalCollision()
        this.applyGravity()
        this.updateHitbox()

        // this.debugHitbox()
        
        this.checkVerticalCollision()

        this.draw()
    }
    updateSides() {
        this.sides.bottom = this.position.y + this.height
        this.sides.top = this.position.y
        this.sides.left = this.position.x
        this.sides.right = this.position.x + this.width
    }

    switchSprite(name){
        if(this.image == this.animations[name].image) return;
        this.currentFrame = 0;
        this.image = this.animations[name].image;
        this.frameRate = this.animations[name].frameRate;
        this.frameBuffer = this.animations[name].frameBuffer;
    }

    checkHorizontalCollision() {
        for (let i = 0; i < this.collisionBlocks.length; i++) {
            const block = this.collisionBlocks[i]

            if (this.hitbox.position.x < block.position.x + block.width &&
                this.hitbox.position.x + this.hitbox.width > block.position.x &&
                this.hitbox.position.y < block.position.y + block.height &&
                this.hitbox.position.y + this.hitbox.height > block.position.y
            ) {
                if (this.velocity.x > 0) {
                    // Collision on the right
                    const offset = this.hitbox.position.x - this.position.x + this.hitbox.width
                    this.position.x = block.position.x  - offset - 0.01
                    break;
                } else if (this.velocity.x < 0) {
                    // Collision on the left
                    const offset = this.hitbox.position.x - this.position.x
                    this.position.x = block.position.x + block.width - offset + 0.01
                    break;
                }
            }

            this.updateSides()

        }

    }

     handleInput(){

        if(this.preventInput) return;
   this.velocity.x = 0

    if(keys.right.isPressed) {
       this.switchSprite('runRight')
       this.velocity.x =this.moveSpeed
       this.lastDirection = "right"
    }

    else if(keys.left.isPressed) {
       this.switchSprite('runLeft')
       this.velocity.x = -player.moveSpeed
       this.lastDirection = "left"
    } else {
        if(player.lastDirection === 'left') this.switchSprite('idleLeft')
        if(player.lastDirection === 'right') this.switchSprite('idleRight')

    }

}
    applyGravity() {
        this.velocity.y += this.gravity
        this.position.y += this.velocity.y
        this.updateSides()
    }

    checkVerticalCollision() {
        for (let i = 0; i < this.collisionBlocks.length; i++) {
            const block = this.collisionBlocks[i]

            if (this.hitbox.position.x < block.position.x + block.width &&
                this.hitbox.position.x +this.hitbox.width > block.position.x &&
                this.hitbox.position.y < block.position.y + block.height &&
                this.hitbox.position.y +this.hitbox.height > block.position.y
            ){
                if(this.velocity.y > 0) {
                    this.velocity.y = 0
                    // Collision on the bottom
                    const offset = this.hitbox.position.y - this.position.y + this.hitbox.height 
                    this.position.y = block.position.y - offset  - 0.01
                    break;
                }else if(this.velocity.y < 0) {
                    this.velocity.y = 0 
                    // Collision on the top
                    const offset = this.hitbox.position.y - this.position.y
                    this.position.y = block.position.y + block.height - offset + 0.01
                    break;
                }
            }
    }
    }



}
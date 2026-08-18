class Sprite {
    constructor({ position, imageSrc, frameRate = 1, animations, loop = true, autoplay = true }) {
        this.position = position
        this.image = new Image()
        this.image.src = imageSrc
        this.loaded = false
        this.loop = loop
        this.autoplay = autoplay


        this.image.onload = () => {
            this.loaded = true
            this.width = this.image.width / this.frameRate
            this.height = this.image.height
        }

        this.frameRate = frameRate
        this.currentFrame = 0

        // SETTING FRAME RATE PER SECOND (FPS)
        this.elapsedFrames = 0;
        this.frameBuffer = 7
        this.animations = animations
        if (this.animations) {
            for (let key in this.animations) {
                const image = new Image()
                image.src = this.animations[key].imageSrc
                this.animations[key].image = image

            }
            console.log(this.animations);

        }

    }
    draw() {
        if (!this.loaded) return
        const cropBox = {
            position: {
                x: this.width * this.currentFrame,
                y: 0,
            },
            width: this.width,
            height: this.height,
        }
        ctx.drawImage(
            this.image,
            cropBox.position.x,
            cropBox.position.y,
            cropBox.width,
            cropBox.height,
            this.position.x,
            this.position.y,
            this.width,
            this.height
        )
        this.updateFrames()
    }

    play(){
        this.autoplay = true;
    }

    updateFrames() {
        if(!this.autoplay) return
        this.elapsedFrames++

        if (this.elapsedFrames % this.frameBuffer === 0) {
            if (this.currentFrame < this.frameRate - 1) this.currentFrame++
            else if (this.loop) this.currentFrame = 0
        }

    }

}


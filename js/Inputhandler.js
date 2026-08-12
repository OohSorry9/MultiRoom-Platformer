const keys = {
    right: {
        isPressed: false
    },
    left: { 
        isPressed: false 
    }
}



window.addEventListener("keydown", (event)=>{


    switch(event.keyCode){
        case 87: // w key
            if(player.velocity.y === 0) player.velocity.y -= player.jumpHeight
            break;
        case 65: // a key
        keys.left.isPressed = true
            break;
        case 68: // d key

        keys.right.isPressed = true
            break;
    }
    
})

window.addEventListener("keyup", (event)=>{

    switch(event.keyCode){
        case 65: // a key
            keys.left.isPressed = false
            break;
        case 68: // d key
        keys.right.isPressed = false
            break;
    }
    
})



function handleInput(){
    player.velocity.x = 0

    if(keys.right.isPressed) {
        player.switchSprite('runRight')
        player.velocity.x = player.moveSpeed
        player.lastDirection = "right"
    }

    else if(keys.left.isPressed) {
        player.switchSprite('runLeft')
        player.velocity.x = -player.moveSpeed
        player.lastDirection = "left"
    } else {
        if(player.lastDirection === 'left')  player.switchSprite('idleLeft')
        if(player.lastDirection === 'right')  player.switchSprite('idleRight')

    }

}

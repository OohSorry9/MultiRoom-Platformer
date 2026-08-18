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
        for(let i=0; i< doors.length; i++){
            const door = doors[i];
            if(
                player.hitbox.position.x + player.hitbox.width <= door.position.x + door.width &&
                player.hitbox.position.x >= door.position.x &&
                player.hitbox.position.y + player.hitbox.height >= door.position.y &&
                player.hitbox.position.y <= door.position.y + door.height 
            )
            {   
                player.velocity.x =0;
                player.velocity.y = 0;
                player.preventInput = true;
                player.switchSprite('enterDoor')
                return;
            }
        }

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
        case 87:         
        for(let i=0; i< doors.length; i++){
            const door = doors[i];
            if(
                player.hitbox.position.x + player.hitbox.width <= door.position.x + door.width &&
                player.hitbox.position.x >= door.position.x &&
                player.hitbox.position.y + player.hitbox.height >= door.position.y &&
                player.hitbox.position.y <= door.position.y + door.height 
            )
            {
                player.velocity.x =0;
                player.velocity.y = 0;
                player.preventInput = true;
                player.switchSprite('idleRight')
                return;
            }
        }
    }
    
})





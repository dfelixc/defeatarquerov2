namespace SpriteKind {
    export const Buddy = SpriteKind.create()
}
info.onScore(1000, function () {
    music.play(music.melodyPlayable(music.beamUp), music.PlaybackMode.InBackground)
    game.setGameOverEffect(true, effects.confetti)
    game.gameOver(true)
    game.setGameOverScoringType(game.ScoringType.HighScore)
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (lookTo == 0) {
        animation.runImageAnimation(
        miHeroe,
        assets.animation`myAnimLucha`,
        100,
        true
        )
    } else {
        animation.runImageAnimation(
        miHeroe,
        assets.animation`myAnimLucha0`,
        100,
        true
        )
    }
})
controller.anyButton.onEvent(ControllerButtonEvent.Released, function () {
    animation.stopAnimation(animation.AnimationTypes.All, miHeroe)
})
controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    lookTo = 0
    animation.runImageAnimation(
    miHeroe,
    assets.animation`myAnimWalkLeft`,
    200,
    true
    )
})
sprites.onOverlap(SpriteKind.Enemy, SpriteKind.Enemy, function (sprite, otherSprite) {
    sprite.setVelocity(20, 20)
    otherSprite.setVelocity(-20, -20)
})
controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    lookTo = 1
    animation.runImageAnimation(
    miHeroe,
    assets.animation`myAnimWalkRight`,
    200,
    true
    )
})
info.onLifeZero(function () {
    game.gameOver(false)
    game.setGameOverScoringType(game.ScoringType.HighScore)
})
function spawnEnemy () {
    enemyX = [-24, 184]
    malo = sprites.create(img`
        . . 3 3 . . . 3 3 . . . . . . . 
        . 3 1 1 2 . . 3 1 3 . . 3 3 3 . 
        . 3 1 1 2 . . 3 1 3 . 3 1 1 3 . 
        . . 3 2 2 . . 2 1 2 . 2 1 1 3 . 
        . 3 3 . . . . . 2 2 . 2 2 2 . . 
        3 1 1 2 2 . . . . . . . 3 3 . . 
        3 1 1 1 2 . . . . . . 2 1 1 3 3 
        3 1 1 2 . . . . . . 3 1 1 1 1 3 
        . 3 2 2 . . . . . . . 2 1 1 3 . 
        . . . . . . . 2 . . . . 3 3 . . 
        . . 2 2 2 . 2 1 2 . . 2 2 2 . . 
        . 3 1 1 2 2 3 1 1 2 . 2 1 1 3 3 
        3 1 1 1 2 2 1 1 1 2 . 2 1 1 1 3 
        3 1 1 3 . . 3 1 3 . . . 3 1 1 3 
        3 3 3 . . . . 3 3 . . . . 3 3 . 
        . . . . . . . . . . . . . . . . 
        `, SpriteKind.Enemy)
    malo.setPosition(enemyX._pickRandom(), randint(80, 100))
    malo.follow(miHeroe, MaloSpeed)
    malo.setStayInScreen(true)
    malo.setBounceOnWall(true)
    animation.runImageAnimation(
    malo,
    assets.animation`Enemigo`,
    200,
    true
    )
}
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    if (controller.A.isPressed()) {
        info.changeScoreBy(10)
        MaloSpeed += 3
        music.play(music.melodyPlayable(music.powerUp), music.PlaybackMode.InBackground)
        sprites.destroy(otherSprite, effects.fire, 500)
        if (info.score() == LifeUp) {
            info.changeLifeBy(1)
            LifeUp += 50
            music.play(music.melodyPlayable(music.beamUp), music.PlaybackMode.UntilDone)
        }
    } else {
        info.changeLifeBy(-1)
        music.play(music.melodyPlayable(music.powerDown), music.PlaybackMode.InBackground)
        sprites.destroy(miHeroe, effects.disintegrate, 500)
        sprites.destroyAllSpritesOfKind(SpriteKind.Enemy, effects.smiles, 1000)
        playerOnScreen = false
    }
})
let malo: Sprite = null
let enemyX: number[] = []
let miHeroe: Sprite = null
let lookTo = 0
let LifeUp = 0
let MaloSpeed = 0
let playerOnScreen = false
info.setScore(0)
info.setLife(3)
tiles.setCurrentTilemap(tilemap`myWall`)
scene.setBackgroundImage(assets.image`MiBackground`)
game.splash("DEFEAT", "usa fas flechas y botón A para luchar")
let enemyOnScreen = false
playerOnScreen = false
MaloSpeed = 10
LifeUp = 50
game.onUpdateInterval(3000, function () {
    if (playerOnScreen == false) {
        miHeroe = sprites.create(assets.image`heroeLaser`, SpriteKind.Player)
        controller.moveSprite(miHeroe, 30, 30)
        miHeroe.setPosition(77, 80)
        miHeroe.setStayInScreen(true)
        playerOnScreen = true
    }
    if (playerOnScreen == true) {
        spawnEnemy()
    }
})

info.onScore(100, function () {
    game.gameOver(true)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    info.changeScoreBy(1)
    EndFruit.setPosition(randint(0, 160), randint(0, 120))
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    game.gameOver(false)
})
let EndFruit: Sprite = null
let PlayerBlock = sprites.create(img`
    . . . . . . . . . . . . . . . . 
    . c c c c c c c c c c c c c c . 
    . c a a a a a a a a a a a a c . 
    . c a a a a a a a a a a a a c . 
    . c a a a a a a a a a a a a c . 
    . c a a c c a a a a c c a a c . 
    . c a a c b a a a a b c a a c . 
    . c a a c b a a a a b c a a c . 
    . c a a c c a a a a c c a a c . 
    . c a a a a a a a a a a a a c . 
    . c a a a a a a a a a a a a c . 
    . c a a a a a a a a a a a a c . 
    . c a a a a a c c a a a a a c . 
    . c a a a a a a a a a a a a c . 
    . c c c c c c c c c c c c c c . 
    . . . . . . . . . . . . . . . . 
    `, SpriteKind.Player)
controller.moveSprite(PlayerBlock)
EndFruit = sprites.create(img`
    . . . . . . . . . . . 6 6 6 6 6 
    . . . . . . . . . 6 6 7 7 7 7 8 
    . . . . . . 8 8 8 7 7 8 8 6 8 8 
    . . e e e e c 6 6 8 8 . 8 7 8 . 
    . e 2 5 4 2 e c 8 . . . 6 7 8 . 
    e 2 4 2 2 2 2 2 c . . . 6 7 8 . 
    e 2 2 2 2 2 2 2 c . . . 8 6 8 . 
    e 2 e e 2 2 2 2 e e e e c 6 8 . 
    c 2 e e 2 2 2 2 e 2 5 4 2 c 8 . 
    . c 2 e e e 2 e 2 4 2 2 2 2 c . 
    . . c 2 2 2 e e 2 2 2 2 2 2 2 e 
    . . . e c c e c 2 2 2 2 2 2 2 e 
    . . . . . . . c 2 e e 2 2 e 2 c 
    . . . . . . . c e e e e e e 2 c 
    . . . . . . . . c e 2 2 2 2 c . 
    . . . . . . . . . c c c c c . . 
    `, SpriteKind.Food)
EndFruit.setPosition(randint(0, 160), randint(0, 120))
let DuckEnemy = sprites.create(img`
    . . . . . . . . . b 5 b . . . . 
    . . . . . . . . . b 5 b . . . . 
    . . . . . . b b b b b b . . . . 
    . . . . . b b 5 5 5 5 5 b . . . 
    . . . . b b 5 b c 5 5 d 4 c . . 
    . b b b b 5 5 5 b f d d 4 4 4 b 
    . b d 5 b 5 5 b c b 4 4 4 4 b . 
    . . b 5 5 b 5 5 5 4 4 4 4 b . . 
    . . b d 5 5 b 5 5 5 5 5 5 b . . 
    . b d b 5 5 5 d 5 5 5 5 5 5 b . 
    b d d c d 5 5 b 5 5 5 5 5 5 b . 
    c d d d c c b 5 5 5 5 5 5 5 b . 
    c b d d d d d 5 5 5 5 5 5 5 b . 
    . c d d d d d d 5 5 5 5 5 d b . 
    . . c b d d d d d 5 5 5 b b . . 
    . . . c c c c c c c c b b . . . 
    `, SpriteKind.Enemy)
DuckEnemy.setPosition(randint(0, 160), randint(0, 120))
DuckEnemy.follow(PlayerBlock, 50)
PlayerBlock.setFlag(SpriteFlag.StayInScreen, true)
EndFruit.setFlag(SpriteFlag.StayInScreen, true)
DuckEnemy.setFlag(SpriteFlag.StayInScreen, true)

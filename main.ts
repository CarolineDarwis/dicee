function SetDicePatterns () {
    list = [
    images.createImage(`
        . . . . .
        . . . . .
        . . # . .
        . . . . .
        . . . . .
        `),
    images.createImage(`
        . . . . .
        . # . . .
        . . . . .
        . . . # .
        . . . . .
        `),
    images.createImage(`
        . . . . .
        . # . . .
        . . # . .
        . . . # .
        . . . . .
        `),
    images.createImage(`
        . . . . .
        . # . # .
        . . . . .
        . # . # .
        . . . . .
        `),
    images.createImage(`
        . . . . .
        . # . # .
        . . # . .
        . # . # .
        . . . . .
        `),
    images.createImage(`
        . . . . .
        . # . # .
        . # . # .
        . # . # .
        . . . . .
        `)
    ]
}
function RollDice () {
    list[randint(0, 5)].showImage(0)
}
input.onGesture(Gesture.Shake, function () {
    RollDice()
    basic.pause(100)
})
let list: Image[] = []
SetDicePatterns()
RollDice()
basic.forever(function () {
	
})

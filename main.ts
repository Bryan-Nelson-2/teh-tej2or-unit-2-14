/* Copyright (c) 2020 MTHS All rights reserved
 *
 * Created by: Mr. Coxall
 * Created on: Sep 2020
 * This program shows while loops in action
*/

// variables
let sprite: game.LedSprite = null
let loopCounter = 0

// setup
basic.showIcon(IconNames.Happy)
basic.pause(500)
basic.clearScreen()

// when "B" is pressed, the pixels around the edge

input.onButtonPressed(Button.B, function () {
   
    // setup
    basic.clearScreen()
    loopCounter = 0
    sprite = game.createSprite(0, 0)

    while (loopCounter <= 5) {
        sprite.set(LedSpriteProperty.Y, loopCounter)
        loopCounter = loopCounter + 1
        basic.pause(300)
    }
    sprite.delete()

    // setup
    basic.clearScreen()
    loopCounter = 0
    sprite = game.createSprite(0, 4)

    while (loopCounter <= 4) {
        sprite.set(LedSpriteProperty.X, loopCounter)
        loopCounter = loopCounter + 1
        basic.pause(300)
    }
    sprite.delete()
    
    // setup
    basic.clearScreen()
    loopCounter = 5
    sprite = game.createSprite(5, 5)

    while (loopCounter >= 0) {
        sprite.set(LedSpriteProperty.Y, loopCounter)
        loopCounter = loopCounter - 1
        basic.pause(300)
    }
    sprite.delete()

    // setup
    basic.clearScreen()
    loopCounter = 5
    sprite = game.createSprite(4, 0)

    while (loopCounter > 0) {
        sprite.set(LedSpriteProperty.X, loopCounter)
        loopCounter = loopCounter -1 
        basic.pause(300)
    }
    sprite.delete()
   
})

// when "A" is pressed, the pixels around the edge

input.onButtonPressed(Button.A, function () {
   
    // setup
    basic.clearScreen()
    loopCounter = 0
    sprite = game.createSprite(0, 0)

    while (loopCounter <= 5) {
        sprite.set(LedSpriteProperty.X, loopCounter)
        loopCounter = loopCounter + 1
        basic.pause(300)
    }
    sprite.delete()

    // setup
    basic.clearScreen()
    loopCounter = 0
    sprite = game.createSprite(4, 0)

    while (loopCounter <= 4) {
        sprite.set(LedSpriteProperty.Y, loopCounter)
        loopCounter = loopCounter + 1
        basic.pause(300)
    }
    sprite.delete()
    
    // setup
    basic.clearScreen()
    loopCounter = 5
    sprite = game.createSprite(5, 5)

    while (loopCounter >= 0) {
        sprite.set(LedSpriteProperty.X, loopCounter)
        loopCounter = loopCounter - 1
        basic.pause(300)
    }
    sprite.delete()

    // setup
    basic.clearScreen()
    loopCounter = 5
    sprite = game.createSprite(0, 4)

    while (loopCounter > 0) {
        sprite.set(LedSpriteProperty.Y, loopCounter)
        loopCounter = loopCounter -1 
        basic.pause(300)
    }
    sprite.delete()
   
})

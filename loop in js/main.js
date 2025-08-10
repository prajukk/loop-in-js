class Game {
    score = 0;
    constructor(name, health, weakness) {
        this.name = name
        this.health = health
        this.weakness = weakness
    }
    pause() {
        console.log("character" + this.name + " has chosen to pause")
    }
    quit() {
        console.log("character" + this.health + " has chosen to quit")
    }
}
const player1 = new Game("harry", 23, 22);
const player2 = new Game("max", 21, 28);
player1.quit()
player2.score = player2.score = 5;
export class GameState {
    constructor() {
        this.reset();
    }

    reset() {
        this.goodCards = 0;
        this.wrongCards = 0;
    }
}
import {GameState} from "./GameState";
import {settings as s} from "./settings";
import {cards} from "./cards";

const memory = {
    init() {
        this.gameStatus = new GameState();
        this.cardContainerElement = document.querySelector(s.cardContainerSelector);

        this.generateCardElements();
    },
    generateCardElements() {
        for (const card of cards) {
            // TODO : Move to <template> in HTML
            this.cardContainerElement.insertAdjacentHTML('beforeend', s.generateCardElement(card));
        }
    }
}

memory.init();
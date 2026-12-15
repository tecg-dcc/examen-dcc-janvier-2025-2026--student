import {GameState} from "./GameState";
import {settings as s} from "./settings";
import {cards} from "./cards";

const memory = {
    init() {
        this.gameStatus = new GameState();
        this.cardContainerElement = document.querySelector(s.cardContainerSelector);
        // TODO : shuffle cards
        this.generateCardElements();
        this.addEventListeners();
    },
    addEventListeners() {
        document.querySelectorAll(s.cardSelector).forEach((cardElement) => {
            cardElement.addEventListener('click', (evt) => {
                console.log(evt.currentTarget);
                evt.currentTarget.classList.remove(s.flippedClass);
            });
        });
    },
    generateCardElements() {
        for (const card of cards) {
            // TODO : Move to <template> in HTML
            this.cardContainerElement.insertAdjacentHTML('beforeend', s.generateCardElement(card));
        }
    }
}

memory.init();
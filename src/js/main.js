import {GameState} from "./GameState";
import {settings as s} from "./settings";
import {cards} from "./cards";

const memory = {
    init() {
        this.gameStatus = new GameState();
        this.firstCard = null;
        this.secondCard = null;
        this.cardContainerElement = document.querySelector(s.cardContainerSelector);
        this.timerElement = document.querySelector(s.timerSelector);
        this.remainingTime = s.maxTimeLeft;
        this.intervalID = null;


        // TODO : shuffle cards
        this.generateCardElements();
        this.addEventListeners();
        this.displayTime();
    },
    compareCards() {
        if (this.firstCard.dataset.name === this.secondCard.dataset.name) {
            this.gameStatus.goodCards += 2;
        } else {
            this.gameStatus.wrongCards += 2;
            this.firstCard.classList.add(s.flippedClass);
            this.secondCard.classList.add(s.flippedClass);
        }
    }, play(evt) {

        if (this.intervalID === null) {

            this.intervalID = setInterval(() => {
                this.updateTime();
            }, 1000);
        }

        evt.currentTarget.classList.remove(s.flippedClass);
        if (this.firstCard === null && this.secondCard === null) {
            this.firstCard = evt.currentTarget;
        } else {
            // Ici on a les deux cartes !
            this.secondCard = evt.currentTarget;
            setTimeout(() => {
                this.compareCards();
            }, s.flipDelay);
        }
    }, addEventListeners() {
        document.querySelectorAll(s.cardSelector).forEach((cardElement) => {
            cardElement.addEventListener('click', (evt) => {
                this.play(evt);
            });
        });
    },
    generateCardElements() {
        for (const card of cards) {
            // TODO : Move to <template> in HTML
            this.cardContainerElement.insertAdjacentHTML('beforeend', s.generateCardElement(card));
        }
    },
    updateTime() {
        this.remainingTime--;
        if (this.remainingTime === 0) {
            clearInterval(this.intervalID);
            this.intervalID = null;
        }
        this.displayTime();
    },
    displayTime() {
        const minutes = Math.trunc(this.remainingTime / 60);
        const seconds = this.remainingTime % 60;

        this.timerElement.textContent = `${minutes < 10 ? '0' : ''}${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
    },
}

memory.init();
import {GameState} from "./GameState";
import {settings as s} from "./settings";
import {cards} from "./cards";

const memory = {
    init() {
        this.gameStatus = new GameState();
        this.firstCard = null;
        this.secondCard = null;
        this.cardContainerElement = document.querySelector(s.cardContainerSelector);
        this.dialogElement = document.querySelector(s.dialogSelector);
        this.feedbackElement = document.querySelector(s.feedbackSelector);
        this.timerElement = document.querySelector(s.timerSelector);
        this.formElement = document.querySelector(s.formSelector);
        this.remainingTime = s.maxTimeLeft;
        this.intervalID = null;
        this.shuffleCardElements();
        this.generateCardElements();
        this.addEventListeners();
        this.displayTime();
    },
    shuffleCardElements() {
        for (let i = 0; i < cards.length; i++) {
            const randomIDX = Math.floor(Math.random() * cards.length);
            [cards[i], cards[randomIDX]] = [cards[randomIDX], cards[i]];
        }
    },
    compareCards() {
        if (this.firstCard.dataset.name === this.secondCard.dataset.name) {
            this.gameStatus.goodCards += 2;
        } else {
            this.gameStatus.wrongCards += 2;
            this.firstCard.classList.add(s.flippedClass);
            this.secondCard.classList.add(s.flippedClass);
        }
        this.firstCard = null;
        this.secondCard = null;

    }, startTimer() {
        if (this.intervalID === null) {
            this.intervalID = setInterval(() => {
                this.updateTime();
            }, 1000);
        }
    },
    isPlaying() {
        return this.firstCard !== null && this.secondCard !== null
    },
    play(evt) {

        if (this.isPlaying()) {
            return
        }

        this.startTimer();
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

        this.formElement.addEventListener('submit', (evt) => {
            evt.preventDefault();
            this.dialogElement.close();
            this.shuffleCardElements();
            this.generateCardElements();
            this.addEventListeners();
            this.remainingTime = s.maxTimeLeft;
            this.displayTime();
            this.stopTimer();
            this.gameStatus.reset();
        });
    },
    generateCardElements() {
        this.cardContainerElement.innerHTML = "";
        for (const card of cards) {
            // TODO : Move to <template> in HTML
            this.cardContainerElement.insertAdjacentHTML('beforeend', s.generateCardElement(card));
        }
    },
    stopTimer() {
        clearInterval(this.intervalID);
        this.intervalID = null;
    }, updateTime() {
        this.remainingTime--;
        if (this.remainingTime === 0) {
            this.stopTimer();
            this.gameOver();
        }
        this.displayTime();
    },
    displayTime() {
        const minutes = Math.trunc(this.remainingTime / 60);
        const seconds = this.remainingTime % 60;
        this.timerElement.textContent = `${minutes < 10 ? '0' : ''}${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
    },

    gameOver() {
        this.dialogElement.showModal();
        this.feedbackElement.textContent = s.getFeedback(this.gameStatus.goodCards, this.gameStatus.wrongCards, s.maxTimeLeft - this.remainingTime)
    }
}

memory.init();
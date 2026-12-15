import {GameState} from "./GameState";
import {settings as s} from "./settings";
import {cards} from "./cards";

const memory = {
    init() {
        this.gameStatus = new GameState();
        this.cardContainerElement = document.querySelector(s.cardContainerSelector);
        this.dialogElement = document.querySelector(s.dialogSelector);
        this.feedbackElement = document.querySelector(s.feedbackSelector);
        this.timerElement = document.querySelector(s.timerSelector);
        this.formElement = document.querySelector(s.formSelector);
        this.templateContent = document.getElementById(s.templateCardID).content;
        this.formElement.addEventListener('submit', (evt) => {
            evt.preventDefault();
            this.reset();
        });

        this.reset();
    }, reset() {
        this.firstCard = null;
        this.secondCard = null;
        this.dialogElement.close();
        this.shuffleCard();
        this.generateCardElements();
        this.remainingTime = s.maxTimeLeft;
        this.displayTime();
        this.stopTimer();
        this.gameStatus.reset();
    }, shuffleCard() {
        for (let i = 0; i < cards.length; i++) {
            const randomIDX = Math.floor(Math.random() * cards.length);
            [cards[i], cards[randomIDX]] = [cards[randomIDX], cards[i]];
        }
    }, compareCards() {
        if (this.firstCard.dataset.name === this.secondCard.dataset.name) {
            this.gameStatus.goodCards += 2;
        } else {
            this.gameStatus.wrongCards += 2;
            this.firstCard.classList.add(s.flippedClass);
            this.secondCard.classList.add(s.flippedClass);
        }
        this.firstCard = null;
        this.secondCard = null;

        if (this.gameStatus.goodCards === cards.length) {
            this.stopTimer();
            this.displayModal();
        }

    }, startTimer() {
        if (this.intervalID === null) {
            this.intervalID = setInterval(() => {
                this.updateTime();
            }, 1000);
        }
    }, isPlaying() {
        return this.firstCard !== null && this.secondCard !== null
    }, play(evt) {
        if (this.isPlaying()) {
            return
        }
        this.startTimer();
        evt.currentTarget.classList.remove(s.flippedClass);

        if (this.firstCard === null) {
            this.firstCard = evt.currentTarget;
        } else {
            // Ici on a les deux cartes !
            this.secondCard = evt.currentTarget;
            setTimeout(() => {
                this.compareCards();
            }, s.flipDelay);
        }


    }, generateCardElements() {
        this.cardContainerElement.innerHTML = "";

        for (const card of cards) {
            // 1. cloner un element à partir de l'élément template
            // 2 Adapter l'élément... 3 endroits à changer
            // a. changer data-name
            // b. changer src de l'img
            // c. changer l'attribut alt de l'image
            // 3. Mettre l'élément (qui vient d'être crée) dans le DOM
            // 1.
            const cardElement = this.templateContent.cloneNode(true).querySelector('div');
            // 1.a
            cardElement.setAttribute('data-name', card.name);
            // 1.b
            cardElement.querySelector('img').src = './img/' + card.path;
            // 1.c
            cardElement.querySelector('img').alt = "Logo de " + card.name

            cardElement.addEventListener('click', (evt) => {
                this.play(evt);
            });
            this.cardContainerElement.insertAdjacentElement('beforeend', cardElement);
        }
    }, stopTimer() {
        clearInterval(this.intervalID);
        this.intervalID = null;
    }, stopGame() {
        this.stopTimer();
    }, updateTime() {
        this.remainingTime--;
        if (this.remainingTime === 0) {
            this.stopGame();
        }
        this.displayTime();
    }, displayTime() {
        const minutes = Math.trunc(this.remainingTime / 60);
        const seconds = this.remainingTime % 60;
        this.timerElement.textContent = `${minutes < 10 ? '0' : ''}${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
    }, displayModal() {
        this.dialogElement.showModal();
        this.feedbackElement.textContent = s.getFeedback(this.gameStatus.goodCards, this.gameStatus.wrongCards, s.maxTimeLeft - this.remainingTime)
    }
}

memory.init();
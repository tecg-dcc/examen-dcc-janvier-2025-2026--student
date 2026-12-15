export const settings = {
    cardContainerSelector: '.game-board',
    timerSelector: '.timer',
    cardSelector: '.card',
    flipDelay: 2000,
    maxTimeLeft: 10,
    dialogSelector: '.play-again',
    feedbackSelector: '.feedback',
    formSelector: '.play-again__form',
    flippedClass: 'flipped',
    templateCardID: 'template-card',
    getFeedback(NbCorrectCards, nbWrongCards, timeLeft) {
        return `Vous avez deviné ${NbCorrectCards} carte${NbCorrectCards > 1 ? 's' : ''} et ${nbWrongCards} mauvaise${nbWrongCards > 1 ? 's' : ''} carte${nbWrongCards > 1 ? 's' : ''} endéans ${timeLeft} secondes.`;
    },
    generateCardElement(card) {
        return `<div class="card flipped" data-name="${card.name}">
    <div class="card-inner">
        <div class="card-front">
            <img width="200" height="200" src="./img/${card.path}" alt="Logo de ${card.name}"/>
        </div>
        <div class="card-back">
            <span>{&nbsp;}</span>
        </div>
    </div>
</div>`
    },
};
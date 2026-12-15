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
};
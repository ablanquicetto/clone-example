export class Card {
    element;
    selector;
    constructor(selector) {
        this.selector = selector;
    }
    getTemplate() {
        const cardTemplate = document.querySelector(this.selector);
        const cardElement = cardTemplate.content
            .querySelector(".card")
            .cloneNode(true);
        return cardElement;
    }
    // Usamos una función  flecha.
    // Esto asegura que 'this' siempre apunte a la instancia de Card
    // y no al elemento del DOM que recibió el clic.
    handleMessageClick = () => {
        const cardText = this.element.querySelector(".card__text");
        cardText.classList.toggle("card__text_is-active");
    };
    // Método centralizado para instalar los detectores de eventos.
    setEventListeners() {
        const cardText = this.element.querySelector(".card__text");
        cardText.addEventListener("click", this.handleMessageClick);
    }
}

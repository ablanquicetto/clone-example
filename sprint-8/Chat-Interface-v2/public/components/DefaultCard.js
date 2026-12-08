import { Card } from "./Card.js";
export class DefaultCard extends Card {
    text;
    image;
    constructor({ text, image }, selector) {
        super(selector);
        this.text = text;
        this.image = image;
    }
    generateCard() {
        this.element = this.getTemplate();
        // Activamos los detectores de eventos inmediatamente después de obtener el elemento.
        this.setEventListeners();
        const cardAvatar = this.element.querySelector(".card__avatar");
        const cardParagraph = this.element.querySelector(".card__paragraph");
        cardAvatar.src = this.image;
        cardParagraph.textContent = this.text;
        return this.element;
    }
}

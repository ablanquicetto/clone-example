import { Card } from "./Card.js";
export class UserCard extends Card {
    text;
    constructor({ text }, selector) {
        super(selector);
        this.text = text;
    }
    generateCard() {
        this.element = this.getTemplate();
        this.setEventListeners();
        const cardParagraph = this.element.querySelector(".card__paragraph");
        cardParagraph.textContent = this.text;
        return this.element;
    }
}

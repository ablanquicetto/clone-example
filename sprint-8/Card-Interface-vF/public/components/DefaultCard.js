import { Card } from "./Card.js";
import {} from "../types/types.js";
export class DefaultCard extends Card {
    constructor({ title, image }, selector) {
        super(selector);
        this.title = title;
        this.image = image;
    }
    generateCard() {
        this.element = this.getTemplate();
        this.setEventListeners();
        const cardImage = this.element.querySelector(".card__image");
        const cardTitle = this.element.querySelector(".card__title");
        cardImage.src = this.image;
        cardImage.alt = this.title;
        cardTitle.textContent = this.title;
        return this.element;
    }
}

import { Card } from "./Card.js";
import {} from "../types/types.js";
export class HorizontalCard extends Card {
    constructor({ title, description, price, image }, selector) {
        super(selector);
        this.title = title;
        this.description = description;
        this.price = price;
        this.image = image;
    }
    generateCard() {
        this.element = this.getTemplate();
        this.setEventListeners();
        const cardImage = this.element.querySelector(".card__image");
        const cardTitle = this.element.querySelector(".card__title");
        const cardInfo = this.element.querySelector(".card__info");
        const cardPrice = this.element.querySelector(".card__price-property");
        cardImage.src = this.image;
        cardImage.alt = this.title;
        cardTitle.textContent = this.title;
        cardInfo.textContent = this.description;
        cardPrice.textContent = this.price;
        return this.element;
    }
}

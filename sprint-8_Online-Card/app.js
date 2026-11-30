"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class CardElement {
    title;
    description;
    price;
    image;
    element;
    constructor(title, description, price, image) {
        this.title = title;
        this.description = description;
        this.price = price;
        this.image = image;
    }
    getTemplate() {
        const cardTemplate = document.querySelector("#horizontal-card");
        const cardElement = cardTemplate.querySelector(",card").cloneNode(true);
        return cardElement;
    }
    generateCard() {
        this.element = this.getTemplate();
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
const bioloidCard = new CardElement("BIOLOID Premium kit", "BIOLOID Premium Kit tiene todo lo necesario para construir robots bípedos e incluye el servomotor Dynamixel Smart y el controlador CM-530.", "$1800", "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/oop/moved_card_detail.jpg");
const cardItem = bioloidCard.generateCard();
document.querySelector(".card-list__items").append(cardItem);
//# sourceMappingURL=app.js.map
import { popupElement, popupImage, popupCloseButton, } from "../utils/constants.js";
export class Card {
    constructor(selector) {
        this.handleOpenPopup = () => {
            const cardImage = this.element.querySelector(".card__image");
            popupImage.src = cardImage.src;
            popupElement.classList.add("popup_is-opened");
        };
        this.handleClosePopup = () => {
            popupImage.src = "";
            popupElement.classList.remove("popup_is-opened");
        };
        this.selector = selector;
    }
    getTemplate() {
        const cardTemplate = document.querySelector(this.selector);
        const cardElement = cardTemplate.content
            .querySelector(".card")
            .cloneNode(true);
        return cardElement;
    }
    setEventListeners() {
        this.element.addEventListener("click", this.handleOpenPopup);
        popupCloseButton.addEventListener("click", this.handleClosePopup);
    }
}

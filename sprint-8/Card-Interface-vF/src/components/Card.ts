import {
  popupElement,
  popupImage,
  popupCloseButton,
} from "../utils/constants.js";

export abstract class Card {
  protected element!: HTMLElement;
  protected selector: string;

  constructor(selector: string) {
    this.selector = selector;
  }

  protected getTemplate(): HTMLElement {
    const cardTemplate = document.querySelector(
      this.selector,
    ) as HTMLTemplateElement;

    const cardElement = cardTemplate.content
      .querySelector(".card")!
      .cloneNode(true) as HTMLElement;

    return cardElement;
  }

  abstract generateCard(): HTMLElement;

  protected handleOpenPopup = (): void => {
    const cardImage = this.element.querySelector(
      ".card__image",
    ) as HTMLImageElement;
    popupImage.src = cardImage.src;
    popupElement.classList.add("popup_is-opened");
  };

  protected handleClosePopup = (): void => {
    popupImage.src = "";
    popupElement.classList.remove("popup_is-opened");
  };

  protected setEventListeners(): void {
    this.element.addEventListener("click", this.handleOpenPopup);
    popupCloseButton.addEventListener("click", this.handleClosePopup);
  }
}

import { Card } from "./Card.js";
import { type CardData } from "../types/types.js";

export class DefaultCard extends Card {
  private title: string;
  private image: string;

  constructor({ title, image }: CardData, selector: string) {
    super(selector);
    this.title = title;
    this.image = image;
  }

  generateCard(): HTMLElement {
    this.element = this.getTemplate();
    this.setEventListeners();

    const cardImage = this.element.querySelector(
      ".card__image",
    ) as HTMLImageElement;
    const cardTitle = this.element.querySelector(".card__title") as HTMLElement;

    cardImage.src = this.image;
    cardImage.alt = this.title;
    cardTitle.textContent = this.title;

    return this.element;
  }
}

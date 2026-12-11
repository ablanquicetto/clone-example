import { Card } from "./Card.js";
import { type CardData } from "../types/types.js";

export class HorizontalCard extends Card {
  private title: string;
  private description: string;
  private price: string;
  private image: string;

  constructor(
    { title, description, price, image }: CardData,
    selector: string,
  ) {
    super(selector);
    this.title = title;
    this.description = description;
    this.price = price;
    this.image = image;
  }

  generateCard(): HTMLElement {
    this.element = this.getTemplate();
    this.setEventListeners();

    const cardImage = this.element.querySelector(
      ".card__image",
    ) as HTMLImageElement;
    const cardTitle = this.element.querySelector(".card__title") as HTMLElement;
    const cardInfo = this.element.querySelector(".card__info") as HTMLElement;
    const cardPrice = this.element.querySelector(
      ".card__price-property",
    ) as HTMLElement;

    cardImage.src = this.image;
    cardImage.alt = this.title;
    cardTitle.textContent = this.title;
    cardInfo.textContent = this.description;
    cardPrice.textContent = this.price;

    return this.element;
  }
}

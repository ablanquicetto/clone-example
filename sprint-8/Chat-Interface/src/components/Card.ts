export abstract class Card {
  protected element!: HTMLElement;
  private selector: string;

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

  // Usamos una función  flecha.
  // Esto asegura que 'this' siempre apunte a la instancia de Card
  // y no al elemento del DOM que recibió el clic.
  protected handleMessageClick = (): void => {
    const cardText = this.element.querySelector(".card__text") as HTMLElement;
    cardText.classList.toggle("card__text_is-active");
  };

  // Método centralizado para instalar los detectores de eventos.
  protected setEventListeners(): void {
    const cardText = this.element.querySelector(".card__text") as HTMLElement;
    cardText.addEventListener("click", this.handleMessageClick);
  }
}
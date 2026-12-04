interface CardData {
  title: string;
  description: string;
  price: string;
  image: string;
}

const items: CardData[] = [
  {
    image:
      "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/oop/moved_card_detail.jpg",
    title: "BIOLOID",
    description:
      "Robot Kit es una popular serie de kits de construcción de robots de la empresa Robotis.La serie incluye varios kits diseñados tanto para principiantes como para usuarios avanzados.En este kit, encontrarás todo lo que necesitas para construir robots únicos y hacer diseños personalizados.El set incluye un software de programación, un mando a distancia, servomotores y mucho más.",
    price: "$999",
  },
  {
    image:
      "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/oop/moved_card_detail.jpg",
    title: "BIOLOID Premium kit",
    description:
      "BIOLOID Premium Kit tiene todo lo necesario para construir robots bípedos e incluye el servomotor Dynamixel Smart y el controlador CM-530. BIOLOID Premium Kit es perfecto para la educación, el entretenimiento y las competiciones de robótica.",
    price: "$1800",
  },
  {
    image:
      "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/oop/moved_card_detail2.png",
    title: "Airwheel",
    description:
      "Este modelo de bicicleta permite utilizar tanto el pedal como el motor eléctrico, así como la combinación de ambos. La Airwheel R8 está equipada con un set de baterías desmontables, que garantizan un suministro de energía suficiente y hacen que tus viajes sean más largos.",
    price: "$2000",
  },
];

const defaultCardButton = document.querySelector(
  ".filter__button_type_grid",
) as HTMLButtonElement;
const horizontalCardButton = document.querySelector(
  ".filter__button_type_column",
) as HTMLButtonElement;

const popupElement = document.querySelector(".popup") as HTMLElement;
const popupImage = document.querySelector(".popup__image") as HTMLImageElement;
const popupCloseButton = document.querySelector(".popup__close") as HTMLButtonElement;

abstract class Card {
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
    const cardImage = this.element.querySelector(".card__image") as HTMLImageElement;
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

class DefaultCard extends Card {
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

class HorizontalCard extends Card {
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

const renderElements = (isGrid: boolean) => {
  const listContainer = document.querySelector(
    ".card-list__items",
  ) as HTMLElement;
  listContainer.innerHTML = "";

  items.forEach((item) => {
    const card = isGrid
      ? new DefaultCard(item, "#default-card")
      : new HorizontalCard(item, "#horizontal-card");

    listContainer.append(card.generateCard());
  });
};

defaultCardButton.addEventListener("click", () => {
  renderElements(true);
});

horizontalCardButton.addEventListener("click", () => {
  renderElements(false);
});

renderElements(false);

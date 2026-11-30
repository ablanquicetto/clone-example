interface CardData {
  title: string;
  description: string;
  price: string;
  image: string;
}

const items: CardData[]= [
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

class CardClass {
  private title: string;
  private description: string;
  private price: string;
  private image: string;
  private element!: HTMLElement;
  private selector: string;

  constructor(
    { title, description, price, image }: CardData,
    selector: string,
  ) {
    this.title = title;
    this.description = description;
    this.price = price;
    this.image = image;
    this.selector = selector;
  }

  private getTemplate(): HTMLElement {
    const cardTemplate = document.querySelector(
      this.selector,
    ) as HTMLTemplateElement;

    const cardElement = cardTemplate.content
      .querySelector(".card")!
      .cloneNode(true) as HTMLElement;

    return cardElement;
  }

  generateCard(): HTMLElement {
    this.element = this.getTemplate();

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

items.forEach((item)=>{
  const bioloidCard = new CardClass(item, "#horizontal-card");
  const cardElement = bioloidCard.generateCard();
  const listContainer = document.querySelector(
    ".card-list__items",
  ) as HTMLElement;
  listContainer.append(cardElement);
});


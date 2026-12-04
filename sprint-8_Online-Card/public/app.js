const items = [
    {
        image: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/oop/moved_card_detail.jpg",
        title: "BIOLOID",
        description: "Robot Kit es una popular serie de kits de construcción de robots de la empresa Robotis.La serie incluye varios kits diseñados tanto para principiantes como para usuarios avanzados.En este kit, encontrarás todo lo que necesitas para construir robots únicos y hacer diseños personalizados.El set incluye un software de programación, un mando a distancia, servomotores y mucho más.",
        price: "$999",
    },
    {
        image: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/oop/moved_card_detail.jpg",
        title: "BIOLOID Premium kit",
        description: "BIOLOID Premium Kit tiene todo lo necesario para construir robots bípedos e incluye el servomotor Dynamixel Smart y el controlador CM-530. BIOLOID Premium Kit es perfecto para la educación, el entretenimiento y las competiciones de robótica.",
        price: "$1800",
    },
    {
        image: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/oop/moved_card_detail2.png",
        title: "Airwheel",
        description: "Este modelo de bicicleta permite utilizar tanto el pedal como el motor eléctrico, así como la combinación de ambos. La Airwheel R8 está equipada con un set de baterías desmontables, que garantizan un suministro de energía suficiente y hacen que tus viajes sean más largos.",
        price: "$2000",
    },
];
const defaultCardButton = document.querySelector(".filter__button_type_grid");
const horizontalCardButton = document.querySelector(".filter__button_type_column");
const popupElement = document.querySelector(".popup");
const popupImage = document.querySelector(".popup__image");
const popupCloseButton = document.querySelector(".popup__close");
class Card {
    element;
    selector;
    constructor(selector) {
        this.selector = selector;
    }
    getTemplate() {
        const cardTemplate = document.querySelector(this.selector);
        const cardElement = cardTemplate.content
            .querySelector(".card")
            .cloneNode(true);
        return cardElement;
    }
    handleOpenPopup = () => {
        const cardImage = this.element.querySelector(".card__image");
        popupImage.src = cardImage.src;
        popupElement.classList.add("popup_is-opened");
    };
    handleClosePopup = () => {
        popupImage.src = "";
        popupElement.classList.remove("popup_is-opened");
    };
    setEventListeners() {
        this.element.addEventListener("click", this.handleOpenPopup);
        popupCloseButton.addEventListener("click", this.handleClosePopup);
    }
}
class DefaultCard extends Card {
    title;
    image;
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
class HorizontalCard extends Card {
    title;
    description;
    price;
    image;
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
const renderElements = (isGrid) => {
    const listContainer = document.querySelector(".card-list__items");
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
export {};
//# sourceMappingURL=app.js.map
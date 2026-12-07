import {defaultCardButton, horizontalCardButton} from "./utils/constants.js";
import {DefaultCard} from "./components/DefaultCard.js";
import {HorizontalCard} from "./components/HorizontalCard.js";
import {Section} from "./components/Section.js";
import {items} from "./utils/constants.js";

defaultCardButton.addEventListener("click", () => {
  defaultCardList.renderItems();
});

horizontalCardButton.addEventListener("click", () => {
  horizontalCardList.renderItems();
});

const defaultCardList = new Section({
  data: items,
  renderer: (item) => {
    const card = new DefaultCard(item, "#default-card");
    const cardElement = card.generateCard();
    defaultCardList.setItem(cardElement);
  }
}, ".card-list__items");

const horizontalCardList = new Section({
  data: items,
  renderer: (item) => {
    const card = new HorizontalCard(item, "#horizontal-card");
    const cardElement = card.generateCard();
    horizontalCardList.setItem(cardElement);
  }
},".card-list__items");

defaultCardList.renderItems();

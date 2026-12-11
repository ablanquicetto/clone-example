import { DefaultCard } from "../components/DefaultCard.js";
import { HorizontalCard } from "../components/HorizontalCard.js";
import { items } from "./constants.js";

export const renderElements = (isGrid: boolean) => {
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

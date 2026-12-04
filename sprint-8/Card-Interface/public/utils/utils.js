import { items } from "./constants.js";
import { DefaultCard } from "../components/DefaultCard.js";
import { HorizontalCard } from "../components/HorizontalCard.js";
export const renderElements = (isGrid) => {
    const listContainer = document.querySelector(".card-list__items");
    listContainer.innerHTML = "";
    items.forEach((item) => {
        const card = isGrid
            ? new DefaultCard(item, "#default-card")
            : new HorizontalCard(item, "#horizontal-card");
        listContainer.append(card.generateCard());
    });
};

import {
  items,
  filterButtons,
  filterListSelector,
  filterButtonTemplate
} from "./utils/constants.js";
import { DefaultCard } from "./components/DefaultCard.js";
import { HorizontalCard } from "./components/HorizontalCard.js";
import { Section } from "./components/Section.js";
import type { CardData } from "./types/types.js";
import {FilterButton} from "./components/FilterButton.js";
import type {FilterButtonData} from "./components/FilterButton.js";

const defaultCardList = new Section<CardData>(
  {
    data: items,
    renderer: (item) => {
      const card = new DefaultCard(item, "#default-card");
      const cardElement = card.generateCard();
      defaultCardList.setItem(cardElement);
    },
  },
  ".card-list__items",
);

const horizontalCardList = new Section<CardData>(
  {
    data: items,
    renderer: (item) => {
      const card = new HorizontalCard(item, "#horizontal-card");
      const cardElement = card.generateCard();
      horizontalCardList.setItem(cardElement);
    },
  },
  ".card-list__items",
);

defaultCardList.renderItems();

const filterList = new Section<FilterButtonData>(
  {
    data: filterButtons, 
    renderer: (item) => {
      const filterButton = new FilterButton(
        {
          data:item,
          handleButtonClick: (isGrid: boolean)=>{
            if(isGrid){
              defaultCardList.renderItems();
            }else{
              horizontalCardList.renderItems();
            }
          }
        }, filterButtonTemplate); 
      filterList.setItem(filterButton.generateButton());
    }
  }, filterListSelector);
filterList.renderItems();

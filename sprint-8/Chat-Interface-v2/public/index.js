import { UserCard } from "./components/UserCard.js";
import { DefaultCard } from "./components/DefaultCard.js";
import { messageList } from "./utils/constants.js";
import { Section } from "./components/Section.js";
import { SubmitForm } from "./components/SubmitForm.js";
const cardList = new Section({
    data: messageList,
    renderer: (item) => {
        const card = item.isOwner
            ? new UserCard(item, "#card-template-user")
            : new DefaultCard(item, "#card-template-default");
        const cardElement = card.generateCard();
        cardList.setItem(cardElement);
    }
}, ".card-list");
cardList.renderItems();
const form = new SubmitForm({ selector: "#form-template" });
const formRenderer = new Section({
    data: [],
    renderer: () => { },
}, ".form-section");
const formElement = form.generateForm();
formRenderer.setItem(formElement);

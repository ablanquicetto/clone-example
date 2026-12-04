import { UserCard } from "./component/UserCard";
import { DefaultCard } from "./component/DefaultCard";
import { messageList } from "./utils/constants";
messageList.forEach((item) => {
    const card = item.isOwner
        ? new UserCard(item, "#card-template-user")
        : new DefaultCard(item, "#card-template-default");
    const cardElement = card.generateCard();
    document.body.append(cardElement);
});

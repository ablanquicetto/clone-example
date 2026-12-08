export class SubmitForm {
    selector;
    element;
    constructor({ selector }) {
        this.selector = selector;
    }
    getTemplate() {
        const formTemplate = document.querySelector(this.selector);
        const formElement = formTemplate.content.querySelector(".form").cloneNode(true);
        return formElement;
    }
    generateForm() {
        this.element = this.getTemplate();
        this.setEvenListener();
        return this.element;
    }
    setEvenListener() {
        this.element.addEventListener("submit", this.handleSubmit);
    }
    handleSubmit = () => {
    };
}

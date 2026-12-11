export class FilterButton {
    constructor({ data, handleButtonClick }, buttonSelector) {
        this.handleClick = () => {
            this.handleButtonClick(this.isGrid);
        };
        this.buttonClass = data.buttonClass;
        this.isGrid = data.isGrid;
        this.buttonSelector = buttonSelector;
        this.handleButtonClick = handleButtonClick;
    }
    getTemplate() {
        const buttonTemplate = document.querySelector(this.buttonSelector);
        const buttonElement = buttonTemplate.content.querySelector(".filter__button").cloneNode();
        return buttonElement;
    }
    generateButton() {
        this.element = this.getTemplate();
        this.element.classList.add(this.buttonClass);
        this.setEventListeners();
        return this.element;
    }
    setEventListeners() {
        this.element.addEventListener("click", this.handleClick);
    }
}

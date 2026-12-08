export class Section {
    renderedItems;
    renderer;
    container;
    constructor({ data, renderer }, containerSelector) {
        this.container = document.querySelector(containerSelector);
        this.renderedItems = data;
        this.renderer = renderer;
    }
    renderItems() {
        this.renderedItems.forEach((item) => {
            this.renderer(item);
        });
    }
    setItem(element) {
        this.container.append(element);
    }
}

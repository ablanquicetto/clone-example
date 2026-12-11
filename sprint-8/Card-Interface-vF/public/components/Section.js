export class Section {
    constructor({ data, renderer }, containerSelector) {
        this.renderedItems = data;
        this.renderer = renderer;
        this.container = document.querySelector(containerSelector);
    }
    clear() {
        this.container.innerHTML = "";
    }
    renderItems() {
        this.clear();
        this.renderedItems.forEach((item) => {
            this.renderer(item);
        });
    }
    setItem(element) {
        this.container.append(element);
    }
}

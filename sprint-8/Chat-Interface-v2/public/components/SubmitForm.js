export class SubmitForm {
    selector;
    element;
    inputList; // Lista de campos del formulario
    handleFormSubmit; // Callback externo
    constructor({ selector, handleFormSubmit, }) {
        this.selector = selector;
        this.handleFormSubmit = handleFormSubmit;
    }
    getTemplate() {
        const formTemplate = document.querySelector(this.selector);
        const formElement = formTemplate.content
            .querySelector(".form")
            .cloneNode(true);
        return formElement;
    }
    generateForm() {
        this.element = this.getTemplate();
        // Guardamos los inputs una sola vez al generar el formulario
        this.inputList = this.element.querySelectorAll(".form__input");
        this.setEventListeners();
        return this.element;
    }
    setEventListeners() {
        this.element.addEventListener("submit", this.handleSubmit);
    }
    handleSubmit = (evt) => {
        evt.preventDefault();
        // Enviamos los valores recogidos al callback externo
        this.handleFormSubmit(this.getInputValues());
        this.element.reset(); // Limpiamos el formulario tras enviar
    };
    // Método para crear un objeto con los datos de todos los campos
    getInputValues() {
        const formValues = {};
        this.inputList.forEach((input) => {
            formValues[input.name] = input.value; // El 'name' del input es la clave del objeto
        });
        return formValues;
    }
}

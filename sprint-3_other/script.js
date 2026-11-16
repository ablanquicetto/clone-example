const form = document.forms.superHeroe;
const inputs = form.querySelectorAll(".form__input, .form__textarea");
const submitButton = form.querySelector(".form__button--submit");

const showInputError = (inputElement, errorMessage) => {
  const errorElement = form.querySelector(`.${inputElement.id}-input-error`);
  inputElement.classList.add("form__input_type_error");
  errorElement.textContent = errorMessage;
  errorElement.classList.add("form__input-error_active");
};

const hideInputError = (inputElement) => {
  const errorElement = form.querySelector(`.${inputElement.id}-input-error`);
  inputElement.classList.remove("form__input_type_error");
  errorElement.textContent = "";
  errorElement.classList.remove("form__input-error_active");
};

// Escribe el resto del código aquí
function toggleButtonState() {
  const allValid = Array.from(inputs).every((input) => input.validity.valid);
  submitButton.disabled = !allValid;
}

inputs.forEach((input) => {
  input.addEventListener("input", () => {
    if (!input.validity.valid) {
      showInputError(input, input.validationMessage);
    } else {
      hideInputError(input);
    }
    toggleButtonState();
  });
});

form.addEventListener("submit", (event) => {
  let formValid = true;

  inputs.forEach((input) => {
    if (!input.validity.valid) {
      showInputError(input, input.validationMessage);
      formValid = false;
    }
  });

  if (!formValid) {
    event.preventDefault();
  }
});

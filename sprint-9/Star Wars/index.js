const form = document.querySelector(".form_type_search");
const content = document.querySelector(".content");
const result = document.querySelector(".content__result");
const error = document.querySelector(".content__error");
const spinner = document.querySelector(".spinner");
async function search(entity, entityId) {
  return await fetch(`https://swapi.info/api/${entity}/${entityId}/`);
}
function renderResult(text) {
  if (!result || !error) return;
  result.textContent = text;
  error.textContent = "";
}
function renderError(err) {
  if (!error || !result) return;
  error.textContent = err;
  result.textContent = "";
}
function renderLoading(isLoading) {
  if (!spinner || !content) return;
  if (isLoading) {
    spinner.classList.add("spinner_visible");
    content.classList.add("content_hidden");
  } else {
    content.classList.remove("content_hidden");
    spinner.classList.remove("spinner_visible");
  }
}
form.addEventListener("submit", async function submit(e) {
  e.preventDefault();
  const entityInput = form.querySelector(".form__select_type_entity");
  const idInput = form.querySelector(".form__input_type_entity-id");
  try {
    debugger;
    renderLoading(true);
    const res = await search(entityInput.value, idInput.value);
    if (res.ok) {
      const data = await res.json();
      renderResult(data.name);
    } else {
      throw new Error(res.status.toString());
    }
  } catch (err) {
    renderError(`Error: ${err}`);
  } finally {
    renderLoading(false);
  }
});
export {};

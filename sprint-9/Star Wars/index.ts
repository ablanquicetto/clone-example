const form = document.querySelector(".form_type_search") as HTMLFormElement;
const content = document.querySelector(".content");
const result = document.querySelector(".content__result");
const error = document.querySelector(".content__error");
const spinner = document.querySelector(".spinner");

async function search(entity: string, entityId: string): Promise<Response> {
  return await fetch(`https://swapi.info/api/${entity}/${entityId}/`);
}

function renderResult(text: string): void {
  if (!result || !error) return;

  result.textContent = text;
  error.textContent = "";
}

function renderError(err: string): void {
  if (!error || !result) return;

  error.textContent = err;
  result.textContent = "";
}

function renderLoading(isLoading: boolean): void {
  if (!spinner || !content) return;

  if (isLoading) {
    spinner.classList.add("spinner_visible");
    content.classList.add("content_hidden");
  } else {
    content.classList.remove("content_hidden");
    spinner.classList.remove("spinner_visible");
  }
}

form.addEventListener(
  "submit",
  async function submit(e: SubmitEvent): Promise<void> {
    e.preventDefault();

    const entityInput = form.querySelector(
      ".form__select_type_entity",
    ) as HTMLSelectElement;
    const idInput = form.querySelector(
      ".form__input_type_entity-id",
    ) as HTMLInputElement;

    try {
      renderLoading(true);
      const res: Response = await search(entityInput.value, idInput.value);

      if (res.ok) {
        const data = await res.json();
        renderResult(data.name);
      } else {
        throw new Error(res.status.toString());
      }
    } catch (err) {
      renderError(`Error: ${err}`);
    }finally{
      renderLoading(false);
    }
  },
);

export interface FilterButtonData{
  buttonClass: string;
  isGrid: boolean;
}

export class FilterButton {
  private buttonClass: string;
  private isGrid: boolean;
  private buttonSelector: string;
  private element!: HTMLButtonElement;
  private handleButtonClick: (isGrid: boolean) => void;
  
  constructor({data, handleButtonClick}:{data: FilterButtonData, handleButtonClick: (isGrid: boolean) => void}, buttonSelector: string) {
    this.buttonClass = data.buttonClass;
    this.isGrid = data.isGrid;
    this.buttonSelector = buttonSelector;
    this.handleButtonClick= handleButtonClick;
  }

  private getTemplate():HTMLButtonElement{
    const buttonTemplate = document.querySelector(this.buttonSelector) as HTMLTemplateElement;
    const buttonElement = buttonTemplate.content.querySelector(".filter__button")!.cloneNode() as HTMLButtonElement;

    return buttonElement;
  }

  generateButton(): HTMLButtonElement{
    this.element = this.getTemplate();
    this.element.classList.add(this.buttonClass);
    this.setEventListeners();
    
    return this.element;
  }

  private setEventListeners(): void{
    this.element.addEventListener("click", this.handleClick);
  }

  private handleClick = ()=>{
    this.handleButtonClick(this.isGrid);
  }
}

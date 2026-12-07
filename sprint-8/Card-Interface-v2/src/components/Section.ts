export type RendererFunction = (item: any) => void;

export class Section{
  private renderedItems: any[];
  private renderer: RendererFunction;
  private container: HTMLElement;

  constructor(
    {data, renderer}: {data: any[], renderer:RendererFunction},
    containerSelector: string){
    this.renderedItems = data;
    this.renderer = renderer;
    this.container = document.querySelector(containerSelector) as HTMLElement;
    }
  
  public clear():void{
    this.container.innerHTML = "";
  }

  public setItem(element: HTMLElement): void{
    this.container.append(element);
  }

  public renderItems(): void{
    this.clear();
    this.renderedItems.forEach((item)=>{
      this.renderer(item);
    });
  }
}
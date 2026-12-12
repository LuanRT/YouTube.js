import { type ObservedArray, YTNode } from '../helpers.js';
import { Parser, type RawNode } from '../index.js';
import ButtonView from './ButtonView.js';
import LockupView from './LockupView.js';
import RendererContext from './misc/RendererContext.js';

export default class HorizontalShelfView extends YTNode {
  static type = 'HorizontalShelfView';

  public items: ObservedArray<LockupView>;
  public previous_button: ButtonView | null;
  public next_button: ButtonView | null;
  public use_header_chevrons: boolean;
  public renderer_context?: RendererContext;

  constructor(data: RawNode) {
    super();
    this.items = Parser.parseArray(data.items, LockupView);
    this.previous_button = Parser.parseItem(data.previousButton, ButtonView);
    this.next_button = Parser.parseItem(data.nextButton, ButtonView);
    this.use_header_chevrons = !!data.useHeaderChevrons;

    if ('rendererContext' in data)
      this.renderer_context = new RendererContext(data.rendererContext);
  }
}
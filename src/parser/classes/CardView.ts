import { YTNode } from '../helpers.js';
import { Parser, type RawNode } from '../index.js';
import RendererContext from './misc/RendererContext.js';

export default class CardView extends YTNode {
  static type = 'CardView';

  public card_style?: string;
  public background: YTNode | null;
  public body_content: YTNode | null;
  public disable_top_content_padding: boolean;
  public disable_body_content_padding: boolean;
  public accessibility_id?: string;
  public renderer_context?: RendererContext;

  constructor(data: RawNode) {
    super();
    this.card_style = data.cardStyle;
    this.background = Parser.parseItem(data.background);
    this.body_content = Parser.parseItem(data.bodyContent);
    this.disable_top_content_padding = !!data.disableTopContentPadding;
    this.disable_body_content_padding = !!data.disableBodyContentPadding;

    if ('accessibilityId' in data)
      this.accessibility_id = data.accessibilityId;

    if ('rendererContext' in data)
      this.renderer_context = new RendererContext(data.rendererContext);
  }
}
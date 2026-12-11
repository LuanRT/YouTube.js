import { type ObservedArray, YTNode } from '../helpers.js';
import { Parser, type RawNode } from '../index.js';
import HorizontalShelfView from './HorizontalShelfView.js';
import PageHeaderView from './PageHeaderView.js';
import RendererContext from './misc/RendererContext.js';

export default class OfficialCardView extends YTNode {
  static type = 'OfficialCardView';

  public header: PageHeaderView | null;
  public contents: ObservedArray<HorizontalShelfView>;
  public background_color?: {
    light_theme: number;
    dark_theme: number;
  };
  public base_background_color?: {
    light_theme: number;
    dark_theme: number;
  };
  public force_dark_theme: boolean;
  public reduced_height: boolean;
  public renderer_context?: RendererContext;

  constructor(data: RawNode) {
    super();
    this.header = Parser.parseItem(data.header, PageHeaderView);
    this.contents = Parser.parseArray(data.contents, HorizontalShelfView);

    if ('backgroundColor' in data) {
      this.background_color = {
        light_theme: data.backgroundColor.lightTheme,
        dark_theme: data.backgroundColor.darkTheme
      };
    }

    if ('baseBackgroundColor' in data) {
      this.base_background_color = {
        light_theme: data.baseBackgroundColor.lightTheme,
        dark_theme: data.baseBackgroundColor.darkTheme
      };
    }

    this.force_dark_theme = !!data.forceDarkTheme;
    this.reduced_height = !!data.reducedHeight;

    if ('rendererContext' in data)
      this.renderer_context = new RendererContext(data.rendererContext);
  }
}
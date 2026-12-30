import { YTNode } from '../helpers.js';
import { Parser, type RawNode } from '../index.js';
import LinearLayoutView from './LinearLayoutView.js';
import ThumbnailBadgeView from './ThumbnailBadgeView.js';

export default class HeroCardBodyView extends YTNode {
  static type = 'HeroCardBodyView';

  public body_content: LinearLayoutView | null;
  public top_content: ThumbnailBadgeView | null;

  constructor(data: RawNode) {
    super();
    this.body_content = Parser.parseItem(data.bodyContent, LinearLayoutView);
    this.top_content = Parser.parseItem(data.topContent, ThumbnailBadgeView);
  }
}
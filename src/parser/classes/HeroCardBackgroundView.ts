import { YTNode } from '../helpers.js';
import type { RawNode } from '../index.js';
import Thumbnail from './misc/Thumbnail.js';

export default class HeroCardBackgroundView extends YTNode {
  static type = 'HeroCardBackgroundView';

  public image: Thumbnail[];
  public image_content_mode?: string;

  constructor(data: RawNode) {
    super();
    this.image = Thumbnail.fromResponse(data.image);
    this.image_content_mode = data.image?.contentMode;
  }
}
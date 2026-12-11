import { YTNode } from '../helpers.js';
import type { RawNode } from '../index.js';
import NavigationEndpoint from './NavigationEndpoint.js';
import Text from './misc/Text.js';
import Thumbnail from './misc/Thumbnail.js';

export default class StructuredDescriptionChannelLockup extends YTNode {
  static type = 'StructuredDescriptionChannelLockup';

  public thumbnail: Thumbnail[];
  public title: Text;
  public subscriber_count_text: Text;
  public endpoint: NavigationEndpoint;
  public disable_navigation_endpoint: boolean;
  public thumbnail_width?: number;
  public max_lines_title?: number;
  public max_lines_subscriber_count_text?: number;

  constructor(data: RawNode) {
    super();
    this.thumbnail = Thumbnail.fromResponse(data.thumbnail);
    this.title = new Text(data.title);
    this.subscriber_count_text = new Text(data.subscriberCountText);
    this.endpoint = new NavigationEndpoint(data.navigationEndpoint);
    this.disable_navigation_endpoint = !!data.disableNavigationEndpoint;
    this.thumbnail_width = data.thumbnailWidth;
    this.max_lines_title = data.maxLinesTitle;
    this.max_lines_subscriber_count_text = data.maxLinesSubscriberCountText;
  }
}
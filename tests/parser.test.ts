import { describe, expect, beforeAll, beforeEach, test } from 'vitest';

import { Parser, YTNodes } from '../dist/src/platform/node.js';

const browseCommand = (browseId: string) => ({
  innertubeCommand: {
    commandMetadata: { webCommandMetadata: { url: `/channel/${browseId}`, webPageType: 'WEB_PAGE_TYPE_CHANNEL', apiUrl: '/youtubei/v1/browse' } },
    browseEndpoint: { browseId }
  }
});

describe('Parser', () => {
  const errors: string[] = [];

  beforeAll(() => {
    Parser.setParserErrorHandler((error) => {
      errors.push(`${error.error_type}: ${error.classname}`);
    });
  });

  beforeEach(() => {
    errors.length = 0;
  });

  // Trimmed from an artist search with `lang: 'pt'` and `location: 'BR'` (#1330).
  test('OfficialCardView and HorizontalShelfView', () => {
    const card = Parser.parseItem({
      officialCardViewModel: {
        header: {
          pageHeaderViewModel: {
            title: { dynamicTextViewModel: { text: { content: 'Gusttavo Lima' } } }
          }
        },
        contents: [ {
          horizontalShelfViewModel: {
            items: [ {
              lockupViewModel: {
                metadata: { lockupMetadataViewModel: { title: { content: 'Mix - Gusttavo Lima' } } },
                contentId: 'RDEMkmVJkuj4ru1LR9ttXLpaew',
                contentType: 'LOCKUP_CONTENT_TYPE_PLAYLIST',
                rendererContext: {}
              }
            } ],
            previousButton: { buttonViewModel: { iconName: 'CHEVRON_LEFT', accessibilityText: 'Anterior' } },
            nextButton: { buttonViewModel: { iconName: 'CHEVRON_RIGHT', accessibilityText: 'Próximo' } },
            useHeaderChevrons: true,
            rendererContext: { loggingContext: { loggingDirectives: { visibility: { types: '4' } } } }
          }
        } ],
        backgroundColor: { lightTheme: 4291085508, darkTheme: 4282532418 },
        forceDarkTheme: true,
        baseBackgroundColor: { lightTheme: 4294440951, darkTheme: 4279176975 },
        reducedHeight: true,
        rendererContext: { commandContext: { onTap: browseCommand('UCXooz9whNJZBRTHi9AqdjPw') } }
      }
    }, YTNodes.OfficialCardView);

    expect(errors).toEqual([]);
    expect(card).toBeInstanceOf(YTNodes.OfficialCardView);
    expect(card?.header?.title?.text.toString()).toBe('Gusttavo Lima');
    expect(card?.background_color).toEqual({ light_theme: 4291085508, dark_theme: 4282532418 });
    expect(card?.force_dark_theme).toBe(true);
    expect(card?.renderer_context?.command_context?.on_tap?.payload.browseId).toBe('UCXooz9whNJZBRTHi9AqdjPw');

    const shelf = card?.contents.first();
    expect(shelf).toBeInstanceOf(YTNodes.HorizontalShelfView);
    expect(shelf?.items.first().content_id).toBe('RDEMkmVJkuj4ru1LR9ttXLpaew');
    expect(shelf?.previous_button?.icon_name).toBe('CHEVRON_LEFT');
    expect(shelf?.next_button?.icon_name).toBe('CHEVRON_RIGHT');
    expect(shelf?.use_header_chevrons).toBe(true);
  });

  // Shapes taken from the classes the parser generated in #1330.
  test('CardView, HeroCardBackgroundView and HeroCardBodyView', () => {
    const card = Parser.parseItem({
      cardViewModel: {
        cardStyle: 'CARD_STYLE_HERO',
        background: {
          heroCardBackgroundViewModel: {
            image: { sources: [ { url: 'https://i.ytimg.com/hero.jpg', width: 720, height: 404 } ], contentMode: 'CONTENT_MODE_SCALE_ASPECT_FILL' }
          }
        },
        bodyContent: {
          heroCardBodyViewModel: {
            bodyContent: { linearLayoutViewModel: { items: [] } },
            topContent: { thumbnailBadgeViewModel: { text: 'AO VIVO', badgeStyle: 'THUMBNAIL_OVERLAY_BADGE_STYLE_LIVE' } }
          }
        },
        disableTopContentPadding: true,
        disableBodyContentPadding: false,
        accessibilityId: 'hero-card',
        rendererContext: { commandContext: { onTap: browseCommand('UCXooz9whNJZBRTHi9AqdjPw') } }
      }
    }, YTNodes.CardView);

    expect(errors).toEqual([]);
    expect(card).toBeInstanceOf(YTNodes.CardView);
    expect(card?.card_style).toBe('CARD_STYLE_HERO');
    expect(card?.disable_top_content_padding).toBe(true);
    expect(card?.accessibility_id).toBe('hero-card');

    const background = card?.background?.as(YTNodes.HeroCardBackgroundView);
    expect(background?.image[0].url).toBe('https://i.ytimg.com/hero.jpg');
    expect(background?.image_content_mode).toBe('CONTENT_MODE_SCALE_ASPECT_FILL');

    const body = card?.body_content?.as(YTNodes.HeroCardBodyView);
    expect(body?.body_content).toBeInstanceOf(YTNodes.LinearLayoutView);
    expect(body?.top_content?.text).toBe('AO VIVO');
  });

  // Shape taken from the class the parser generated in #1330.
  test('StructuredDescriptionChannelLockup', () => {
    const infocard = Parser.parseItem({
      compactInfocardRenderer: {
        content: {
          structuredDescriptionChannelLockupRenderer: {
            thumbnail: { thumbnails: [ { url: 'https://yt3.ggpht.com/avatar.jpg', width: 88, height: 88 } ] },
            title: { simpleText: 'Gusttavo Lima' },
            subscriberCountText: { simpleText: '45,6 mi de inscritos' },
            navigationEndpoint: browseCommand('UCXooz9whNJZBRTHi9AqdjPw').innertubeCommand,
            disableNavigationEndpoint: false,
            thumbnailWidth: 88,
            maxLinesTitle: 1,
            maxLinesSubscriberCountText: 1
          }
        }
      }
    }, YTNodes.CompactInfocard);

    expect(errors).toEqual([]);

    const lockup = infocard?.content?.as(YTNodes.StructuredDescriptionChannelLockup);
    expect(lockup?.title.toString()).toBe('Gusttavo Lima');
    expect(lockup?.subscriber_count_text.toString()).toBe('45,6 mi de inscritos');
    expect(lockup?.thumbnail[0].url).toBe('https://yt3.ggpht.com/avatar.jpg');
    expect(lockup?.endpoint.payload.browseId).toBe('UCXooz9whNJZBRTHi9AqdjPw');
    expect(lockup?.disable_navigation_endpoint).toBe(false);
  });
});

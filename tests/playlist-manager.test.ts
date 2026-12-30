import { describe, expect, it, vi } from 'vitest';
import PlaylistManager from '../src/core/managers/PlaylistManager.js';

import type { Actions } from '../src/core/index.js';

describe('PlaylistManager', () => {
  it('sends the playlist id when renaming a playlist', async () => {
    const execute = vi.fn().mockResolvedValue({ data: { actions: [] } });
    const actions = { session: { logged_in: true }, execute } as unknown as Actions;

    await new PlaylistManager(actions).setName('PL123', 'New name');

    expect(execute).toHaveBeenCalledWith('browse/edit_playlist', {
      playlistId: 'PL123',
      actions: [ { action: 'ACTION_SET_PLAYLIST_NAME', playlistName: 'New name' } ]
    });
  });
});

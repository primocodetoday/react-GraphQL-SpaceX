import { describe, expect, it } from 'vitest';
import { formatFromNow, formatLaunchUtc } from '../format-launch';
import { toLaunch } from './launches';

describe('toLaunch', () => {
  it('maps a Launch Library payload onto the card shape', () => {
    const launch = toLaunch({
      id: 'abc',
      name: 'Fallback',
      net: '2020-05-30T19:22:00Z',
      mission: { name: 'Starlink', description: 'Batch' },
      rocket: { configuration: { full_name: 'Falcon 9' } },
      image: { image_url: 'https://img.test/a.jpg' },
      info_urls: [
        { url: 'https://en.wikipedia.org/wiki/Starlink' },
        { url: 'https://www.spacex.com/x' },
      ],
      vid_urls: [
        {
          url: 'https://www.youtube.com/watch?v=1',
          type: { name: 'Official Webcast' },
        },
      ],
      mission_patches: [],
    });

    expect(launch.mission_name).toBe('Starlink');
    expect(launch.rocket.rocket_name).toBe('Falcon 9');
    expect(launch.links.wikipedia).toMatch(/wikipedia/);
    expect(launch.links.article_link).toMatch(/spacex\.com/);
    expect(launch.links.video_link).toMatch(/youtube/);
    expect(launch.links.flickr_images).toEqual(['https://img.test/a.jpg']);
  });
});

describe('formatLaunchUtc', () => {
  it('prints the utc clock time', () => {
    expect(formatLaunchUtc('2020-05-30T19:22:00.000Z')).toBe(
      '30 May 2020 at 7:22:00 pm UTC',
    );
  });
});

describe('formatFromNow', () => {
  it('counts whole hours from the start of the launch hour', () => {
    expect(
      formatFromNow('2020-05-30T19:22:00Z', Date.parse('2020-05-30T22:00:00Z')),
    ).toBe('3 hours ago');
  });
});

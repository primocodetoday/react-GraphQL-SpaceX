import { useEffect, useState } from 'react';

const API = 'https://ll.thespacedevs.com/2.3.0/launches';
const LIST = 'lsp__id=121&limit=12&mode=detailed';

// ponytail: Launch Library's free tier is 15 requests/hour per IP.
// This cache covers a session; add their API key if the app is shared widely.
const cache = new Map();

function imageUrl(image) {
  if (!image) return null;
  if (typeof image === 'string') return image;
  return image.image_url || image.thumbnail_url || null;
}

function firstUrl(list, test) {
  const hit = (list || []).find((item) => item.url && (!test || test(item)));
  return hit ? hit.url : null;
}

export function toLaunch(launch) {
  const info = launch.info_urls || [];
  const vids = launch.vid_urls || [];
  const photo = imageUrl(launch.image);
  const patch =
    (launch.mission_patches || []).map(imageUrl).find(Boolean) || photo;
  const rocket = launch.rocket && launch.rocket.configuration;
  const video =
    firstUrl(
      vids,
      (item) =>
        /youtube\.com|youtu\.be/i.test(item.url) &&
        /official/i.test((item.type && item.type.name) || ''),
    ) ||
    firstUrl(vids, (item) => /youtube\.com|youtu\.be/i.test(item.url)) ||
    firstUrl(vids);

  return {
    id: launch.id,
    mission_name: (launch.mission && launch.mission.name) || launch.name,
    details: (launch.mission && launch.mission.description) || null,
    launch_date_utc: launch.net,
    rocket: {
      rocket_name: (rocket && (rocket.full_name || rocket.name)) || '',
    },
    links: {
      flickr_images: [photo || patch].filter(Boolean),
      mission_patch_small: patch,
      article_link:
        firstUrl(info, (item) => /spacex\.com/i.test(item.url)) ||
        firstUrl(info, (item) => !/wikipedia\.org|reddit\.com/i.test(item.url)),
      video_link: video,
      reddit_campaign: firstUrl(info, (item) => /reddit\.com/i.test(item.url)),
      wikipedia: firstUrl(info, (item) => /wikipedia\.org/i.test(item.url)),
    },
  };
}

function mapList(json) {
  return ((json && json.results) || []).map(toLaunch);
}

function mapOne(json) {
  return json && json.id ? toLaunch(json) : null;
}

function useJson(url, map) {
  const [slot, setSlot] = useState(() => ({
    url,
    data: url && cache.has(url) ? cache.get(url) : null,
  }));

  const data =
    url && cache.has(url)
      ? cache.get(url)
      : slot.url === url
        ? slot.data
        : null;

  useEffect(() => {
    if (!url || cache.has(url)) return undefined;

    let live = true;
    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(String(res.status));
        return res.json();
      })
      .then((json) => {
        if (!live) return;
        const next = map(json);
        cache.set(url, next);
        setSlot({ url, data: next });
      })
      .catch(() => {
        if (!live) return;
        setSlot({ url, data: map(null) });
      });

    return () => {
      live = false;
    };
  }, [url, map]);

  return data;
}

export function usePastLaunches() {
  return useJson(`${API}/previous/?${LIST}&ordering=-net`, mapList) || [];
}

export function useUpcomingLaunches() {
  return useJson(`${API}/upcoming/?${LIST}`, mapList) || [];
}

export function useLaunch(id) {
  return useJson(id ? `${API}/${id}/?mode=detailed` : null, mapOne) || {};
}

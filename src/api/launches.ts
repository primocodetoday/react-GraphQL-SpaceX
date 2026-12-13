import { useEffect, useState } from 'react';

const API = 'https://ll.thespacedevs.com/2.3.0/launches';
const LIST = 'lsp__id=121&limit=12&mode=detailed';
const EMPTY: Launch[] = [];

// ponytail: Launch Library's free tier is 15 requests/hour per IP.
// Memory + sessionStorage so a reload does not spend another request.
// inflight collapses the extra dev StrictMode fetch into the one already running.
const cache = new Map<string, unknown>();
const inflight = new Map<string, Promise<unknown>>();

function readStored<T>(url: string): T | undefined {
  if (cache.has(url)) return cache.get(url) as T;
  try {
    const raw = sessionStorage.getItem(url);
    if (!raw) return undefined;
    const data = JSON.parse(raw) as T;
    cache.set(url, data);
    return data;
  } catch {
    return undefined;
  }
}

function remember<T>(url: string, data: T) {
  cache.set(url, data);
  try {
    sessionStorage.setItem(url, JSON.stringify(data));
  } catch {
    /* private mode or a full quota */
  }
}

function detailFrom(body: string, status: number): string {
  try {
    const parsed = JSON.parse(body) as { detail?: unknown };
    if (typeof parsed.detail === 'string') return parsed.detail;
  } catch {
    /* body is not JSON */
  }
  return `Request failed (${status}).`;
}

function fetchJson(url: string): Promise<unknown> {
  const pending = inflight.get(url);
  if (pending) return pending;

  const request = fetch(url).then(async (res) => {
    if (!res.ok) throw new Error(detailFrom(await res.text(), res.status));
    return res.json() as Promise<unknown>;
  });
  inflight.set(url, request);
  void request.finally(() => {
    if (inflight.get(url) === request) inflight.delete(url);
  });
  return request;
}

export type LaunchLinks = {
  flickr_images: string[];
  mission_patch_small: string | null;
  article_link: string | null;
  video_link: string | null;
  reddit_campaign: string | null;
  wikipedia: string | null;
};

export type Launch = {
  id: string;
  mission_name: string;
  details: string | null;
  launch_date_utc: string | null;
  rocket: { rocket_name: string };
  links: LaunchLinks;
};

type UrlItem = { url?: string; type?: { name?: string } };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function imageUrl(image: unknown): string | null {
  if (!image) return null;
  if (typeof image === 'string') return image;
  if (!isRecord(image)) return null;
  if (typeof image.image_url === 'string') return image.image_url;
  if (typeof image.thumbnail_url === 'string') return image.thumbnail_url;
  return null;
}

function asUrlList(value: unknown): UrlItem[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is UrlItem => isRecord(item));
}

function firstUrl(
  list: UrlItem[],
  test?: (item: UrlItem) => boolean,
): string | null {
  const hit = list.find((item) => item.url && (!test || test(item)));
  return hit?.url ?? null;
}

export function toLaunch(launch: unknown): Launch {
  const raw = isRecord(launch) ? launch : {};
  const mission = isRecord(raw.mission) ? raw.mission : null;
  const rocket = isRecord(raw.rocket) ? raw.rocket : null;
  const configuration =
    rocket && isRecord(rocket.configuration) ? rocket.configuration : null;
  const info = asUrlList(raw.info_urls);
  const vids = asUrlList(raw.vid_urls);
  const photo = imageUrl(raw.image);
  const patch =
    (Array.isArray(raw.mission_patches) ? raw.mission_patches : [])
      .map(imageUrl)
      .find((url): url is string => Boolean(url)) || photo;
  const video =
    firstUrl(
      vids,
      (item) =>
        /youtube\.com|youtu\.be/i.test(item.url ?? '') &&
        /official/i.test(item.type?.name ?? ''),
    ) ||
    firstUrl(vids, (item) => /youtube\.com|youtu\.be/i.test(item.url ?? '')) ||
    firstUrl(vids);

  return {
    id: typeof raw.id === 'string' ? raw.id : '',
    mission_name:
      (typeof mission?.name === 'string' && mission.name) ||
      (typeof raw.name === 'string' && raw.name) ||
      '',
    details:
      typeof mission?.description === 'string' ? mission.description : null,
    launch_date_utc: typeof raw.net === 'string' ? raw.net : null,
    rocket: {
      rocket_name:
        (typeof configuration?.full_name === 'string' &&
          configuration.full_name) ||
        (typeof configuration?.name === 'string' && configuration.name) ||
        '',
    },
    links: {
      flickr_images: [photo || patch].filter((url): url is string =>
        Boolean(url),
      ),
      mission_patch_small: patch ?? null,
      article_link:
        firstUrl(info, (item) => /spacex\.com/i.test(item.url ?? '')) ||
        firstUrl(
          info,
          (item) => !/wikipedia\.org|reddit\.com/i.test(item.url ?? ''),
        ),
      video_link: video,
      reddit_campaign: firstUrl(info, (item) =>
        /reddit\.com/i.test(item.url ?? ''),
      ),
      wikipedia: firstUrl(info, (item) =>
        /wikipedia\.org/i.test(item.url ?? ''),
      ),
    },
  };
}

function mapList(json: unknown): Launch[] {
  const results =
    isRecord(json) && Array.isArray(json.results) ? json.results : [];
  return results.map(toLaunch);
}

function mapOne(json: unknown): Launch | null {
  return isRecord(json) && typeof json.id === 'string' ? toLaunch(json) : null;
}

function useJson<T>(url: string | null, map: (json: unknown) => T) {
  const cached = url ? readStored<T>(url) : undefined;
  const [fetched, setFetched] = useState<{
    url: string;
    data: T | null;
    error: string | null;
  } | null>(null);
  const data =
    cached !== undefined ? cached : fetched?.url === url ? fetched.data : null;

  useEffect(() => {
    if (!url || readStored(url) !== undefined) return undefined;

    let live = true;
    fetchJson(url)
      .then((json) => {
        const next = map(json);
        remember(url, next);
        if (live) setFetched({ url, data: next, error: null });
      })
      .catch((err: unknown) => {
        if (!live) return;
        const message = err instanceof Error ? err.message : 'Request failed.';
        setFetched({ url, data: null, error: message });
      });

    return () => {
      live = false;
    };
  }, [url, map]);

  const error =
    fetched?.url === url && cached === undefined ? fetched.error : null;
  const loading =
    Boolean(url) && cached === undefined && !error && fetched?.url !== url;
  return { data, loading, error };
}

export function usePastLaunches() {
  const { data, loading, error } = useJson(
    `${API}/previous/?${LIST}&ordering=-net`,
    mapList,
  );
  return { launches: data ?? EMPTY, loading, error };
}

export function useUpcomingLaunches() {
  const { data, loading, error } = useJson(`${API}/upcoming/?${LIST}`, mapList);
  return { launches: data ?? EMPTY, loading, error };
}

export function useLaunch(id: string | undefined) {
  const { data, loading, error } = useJson(
    id ? `${API}/${id}/?mode=detailed` : null,
    mapOne,
  );
  return { launch: data, loading, error };
}

import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { feedResponse } from './_utils';

/**
 * Doctor-facing feed: web releases only, releases without entries are
 * dropped. Admin entries are not published here; the app reads them from
 * the API.
 */
export const GET: APIRoute = async ({ site }) => {
  const releases = (
    await getCollection('releases', ({ data }) => data.product === 'web')
  )
    .map(({ data }) => data)
    .filter((release) => release.entries.length > 0);

  return feedResponse(releases, site);
};

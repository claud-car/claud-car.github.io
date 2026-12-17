// Single place to change where the site is published.
//
// - GitHub Pages user site (repo `claud-car.github.io`): SITE_URL = https://claud-car.github.io, BASE_PATH = ''
// - Project site (repo `portfolio`):                     SITE_URL = https://claud-car.github.io, BASE_PATH = '/portfolio'
// - Custom domain (see README):                          SITE_URL = https://example.dev, BASE_PATH = ''
//
// Both values can also be overridden at build time with the SITE_URL and BASE_PATH env variables.

/** Absolute origin of the published site, without trailing slash. */
export const SITE_URL = (process.env.SITE_URL ?? 'https://claud-car.github.io').replace(/\/$/, '');

/** Sub-path the site is served from ('' for a user site or a custom domain). */
export const BASE_PATH = process.env.BASE_PATH ?? '';

/**
 * GoatCounter site code (https://<code>.goatcounter.com): cookieless, anonymous visit counts.
 * Empty = no analytics at all, no script is loaded. In CI it comes from the GOATCOUNTER_CODE repo variable.
 */
export const GOATCOUNTER_CODE = process.env.GOATCOUNTER_CODE ?? '';

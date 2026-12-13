/**
 * Switches for features that were built and held back, then opened deliberately.
 *
 * The vehicle catalog and the record card were opened together; the registry sync with
 * them. Turning one off again closes only the way in - the pages, API and tests stay.
 */

/** The record card (/datasets/:id/record), reached from a row number in the grid. */
export const RECORD_CARD_ENABLED = true;

/**
 * Synchronising the vehicle file with the government registry on data.gov.il
 * (Settings -> Government registry). Built and tested against the full registry. The
 * nightly schedule stays off until it is set in that section; the first real apply
 * should be made with "baseline" ticked.
 */
export const REGISTRY_SYNC_ENABLED = true;

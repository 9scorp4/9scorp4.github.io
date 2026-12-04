/**
 * The handover to metalogue (2026-12-03). The garden's journal, cultivations,
 * library and conservatory now live at metalogue.org; this site stays as a
 * signpost. Each journal page keeps its address, names its new one as
 * canonical, says where it went, and sends the reader on after a moment.
 * The home page and the mycelium stay as they are, with a line: the now, the
 * visitors' book and the console have not moved yet.
 *
 * The mycelium here maps the songs of the now; metalogue's maps its leaves,
 * and will map songs too once the now is ported. Until then this one stays.
 *
 * The lines below were drafted by an agent on the author's word and approved
 * by him (2026-12-03): change none without his word.
 */
export const METALOGUE = 'https://metalogue.org';

/** How long a moved page waits before it sends the reader on, in seconds: long enough to read its line. */
export const MOVED_WAIT = 5;

/** A journal entry's new address: the same slug without the number this site put in front. */
export function journalMovedTo(slug: string): string {
  return `${METALOGUE}/cuaderno/${slug.replace(/^\d+_/, '')}/`;
}

/** How to follow moved into a dialog on the new journal's index. */
export const SUBSCRIBE_MOVED_TO = `${METALOGUE}/cuaderno/#rss`;

export const MOVED_LINES = {
  /** On a page that sends the reader on. `{here}` becomes the link. */
  page: 'this page has been transplanted to {here}. you will be taken there in a moment.',
  pageLink: 'metalogue',
  /** On a page that stays: the home page, the mycelium. */
  home: 'the garden has been transplanted: its journal, cultivations, library and conservatory now grow at {here}. what is still rooted here will follow.',
  homeLink: 'metalogue.org',
  /**
   * The feed's entry on the move. The feed carries the journal and the now: the journal has moved, the now
   * has not, so the entry says where the journal went and that dispatches still arrive here.
   */
  feedTitle: 'the field journal has been transplanted',
  feedBody: `the field journal now grows at ${METALOGUE}. new articles will appear there, not here: to keep following them, give your reader ${METALOGUE}/feed.xml as well. dispatches from the now still arrive in this feed.`,
} as const;

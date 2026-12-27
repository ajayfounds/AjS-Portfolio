// The screen boards in public/case. Raise the number when a board changes, so a phone that
// kept an older copy (or an error in its place) asks for the new one.
const VERSION = 4;
export const boardUrl = (src: string) => `${src}?v=${VERSION}`;

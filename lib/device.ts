// A phone or small tablet: less memory and often mobile data, so it only loads the page being read.
export const onPhone = () => window.matchMedia("(max-width: 760px), (pointer: coarse) and (max-width: 1100px)").matches;

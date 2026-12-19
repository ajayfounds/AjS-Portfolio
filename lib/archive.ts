// Archived features: switched off for now, code kept intact so each can be
// restored by flipping its flag back to false.
//   intro           – HAZEL Verse onboarding (title, Explore / Skip Intro, visitor card)
//   visitorGallery  – /visitor-gallery page, its nav entry and the sidebar card button
// To restore the gallery route, also move app/_archive/visitor-gallery back to app/visitor-gallery.
export const ARCHIVED = {
  intro: true,
  visitorGallery: true
} as const;

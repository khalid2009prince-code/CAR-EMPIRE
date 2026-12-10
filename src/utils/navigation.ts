export interface SectionPosition {
  id: string;
  top: number;
}

/**
 * Resolves which top-level navigation section should be highlighted as active
 * based on current section viewport top positions and a sticky header offset.
 */
export function resolveActiveSectionId(
  sections: SectionPosition[],
  headerOffset = 140
): string {
  if (sections.length === 0) return 'home';

  let activeId = sections[0].id;
  for (const section of sections) {
    if (section.top <= headerOffset) {
      activeId = section.id;
    } else {
      break;
    }
  }
  return activeId;
}

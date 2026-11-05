export type SchematicVisit = {
  name: string;
  imageUrl: string;
  viewedAt: number;
};

export const SCHEMATIC_HISTORY_KEY = "circuitskill-schematic-history-v1";

export function getSchematicVisitId(schematic: {
  name: string;
  imageUrl: string;
}): string {
  return schematic.imageUrl || schematic.name.trim().toLowerCase();
}

export function readSchematicHistory(): SchematicVisit[] {
  try {
    const saved = localStorage.getItem(SCHEMATIC_HISTORY_KEY);
    if (!saved) return [];
    const parsed: unknown = JSON.parse(saved);
    if (!Array.isArray(parsed)) return [];

    return parsed.filter(
      (visit): visit is SchematicVisit =>
        Boolean(visit) &&
        typeof visit === "object" &&
        "name" in visit &&
        "imageUrl" in visit &&
        "viewedAt" in visit &&
        typeof visit.name === "string" &&
        typeof visit.imageUrl === "string" &&
        typeof visit.viewedAt === "number" &&
        Number.isFinite(visit.viewedAt),
    );
  } catch (error) {
    console.error("Could not read schematic history from local storage:", error);
    return [];
  }
}

export function recordSchematicVisit(
  schematic: Omit<SchematicVisit, "viewedAt">,
): void {
  const visit = { ...schematic, viewedAt: Date.now() };
  const visitId = getSchematicVisitId(visit);
  const history = readSchematicHistory().filter(
    (saved) => getSchematicVisitId(saved) !== visitId,
  );

  try {
    localStorage.setItem(
      SCHEMATIC_HISTORY_KEY,
      JSON.stringify([visit, ...history].slice(0, 100)),
    );
  } catch (error) {
    console.error("Could not save schematic history to local storage:", error);
  }
}

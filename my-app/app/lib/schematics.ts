import { collection, getDocs } from "firebase/firestore";
import { db } from "../auth/firebase/config";

export type Schematic = {
  id: string;
  name: string;
  imageUrl: string;
  desc: string;
  category: string;
};

export function createSlug(name: string): string {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export async function getAllSchematics(): Promise<Schematic[]> {
  const querySnapshot = await getDocs(collection(db, "schema"));

  return querySnapshot.docs
    .map((document) => {
      const data = document.data();

      return {
        id: document.id,
        name: data.name ?? "",
        imageUrl: data.imageUrl ?? "",
        desc: data.desc ?? "",
        category: data.category ?? "",
      };
    })
    .filter((item) => item.name && item.imageUrl);
}

export async function getSchematicBySlug(
  slug: string,
): Promise<Schematic | undefined> {
  const schematics = await getAllSchematics();

  return schematics.find((item) => createSlug(item.name) === slug);
}

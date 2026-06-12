import type { CmsReadingItem } from "@/types/cms";
import { getCmsData } from "./cms";

export type ReadingItem = CmsReadingItem;

export const readingNow: ReadingItem[] = getCmsData().readingNow;

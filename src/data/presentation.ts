import type { CmsPresentation, CmsSocial } from "@/types/cms";
import { getCmsData } from "./cms";

export type Social = CmsSocial;
export type Presentation = CmsPresentation;

const presentation: Presentation = getCmsData().presentation;

export default presentation;

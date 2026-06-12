import type { CmsNavItem } from "@/types/cms";
import { getCmsData } from "./cms";

export type NavItem = CmsNavItem;

export const mainNav: NavItem[] = getCmsData().navigation;

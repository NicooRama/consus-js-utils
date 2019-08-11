import {normalizeAccessor} from "../ObjectUtils/ObjectUtils";

export const displayString = (item) => item;
export const displayObject = (item, property) => normalizeAccessor(item,property);
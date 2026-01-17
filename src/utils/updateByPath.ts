import type { JSONObject, JSONValue } from '../types';

export function updateByPath(obj: JSONObject, path: string[], newValue: JSONValue): JSONObject {
    if (path.length === 0) return obj;

    const [key, ...rest] = path;

    return {
        ...obj,
        [key]: rest.length === 0 ? newValue : updateByPath(obj[key] as JSONObject, rest, newValue)
    };
}

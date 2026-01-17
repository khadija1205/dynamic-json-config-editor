import { useState } from 'react';
import type { JSONValue, JSONObject } from '../types';

interface RenderNodeProps {
    value: JSONValue;
    path: string[];
    onChange: (path: string[], value: JSONValue) => void;
    editable: boolean;
}

export function RenderNode({ value, path, onChange, editable }: RenderNodeProps) {
    const [collapsed, setCollapsed] = useState(false);

    const pathLabel = path.join('.');

    // string
    if (typeof value === 'string') {
        return (
            <div className="row">
                <input
                    type="text"
                    value={value}
                    disabled={!editable}
                    onChange={(e) => onChange(path, e.target.value)}
                />
                <span className="path">{pathLabel}</span>
            </div>
        );
    }

    // number
    if (typeof value === 'number') {
        return (
            <div className="row">
                <input
                    type="number"
                    value={value}
                    disabled={!editable}
                    onChange={(e) => onChange(path, Number(e.target.value))}
                />
                <span className="path">{pathLabel}</span>
            </div>
        );
    }

    // boolean
    if (typeof value === 'boolean') {
        return (
            <div className="row">
                <input
                    type="checkbox"
                    checked={value}
                    disabled={!editable}
                    onChange={(e) => onChange(path, e.target.checked)}
                />
                <span className="path">{pathLabel}</span>
            </div>
        );
    }

    // array
    if (Array.isArray(value)) {
        return (
            <div className="node">
                <div className="header" onClick={() => setCollapsed(!collapsed)}>
                    ▶ Array ({value.length}) {collapsed ? '(collapsed)' : ''}
                </div>

                {!collapsed &&
                    value.map((item, index) => (
                        <RenderNode
                            key={index}
                            value={item}
                            path={[...path, String(index)]}
                            onChange={onChange}
                            editable={editable}
                        />
                    ))}
            </div>
        );
    }

    // object
    if (typeof value === 'object' && value !== null) {
        const obj = value as JSONObject;

        return (
            <div className="node">
                <div className="header" onClick={() => setCollapsed(!collapsed)}>
                    ▶ {path[path.length - 1] || 'root'} {collapsed ? '(collapsed)' : ''}
                </div>

                {!collapsed &&
                    Object.entries(obj).map(([key, val]) => (
                        <div key={key} className="row">
                            <span className="key">{key}</span>
                            <RenderNode value={val} path={[...path, key]} onChange={onChange} editable={editable} />
                        </div>
                    ))}
            </div>
        );
    }

    return null;
}

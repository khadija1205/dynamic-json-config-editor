import { useEffect, useState } from 'react';
import { RenderNode } from './components/RenderNode';
import { updateByPath } from './utils/updateByPath';
import type { JSONObject, JSONValue } from './types';
import './App.css';

const initialConfig: JSONObject = {
    cittaAgent: {
        dataBucket: {
            bucketName: 'alpha.tenant.data',
            enabled: true
        }
    },
    replicas: [1, 2, 3]
};

function App() {
    const [config, setConfig] = useState<JSONObject | null>(null);

    const [editable, setEditable] = useState(true);

    useEffect(() => {
        fetch('/config.json')
            .then((res) => res.json())
            .then((data) => setConfig(data));
    }, []);

    if (!config) return <div>Loading config...</div>;

    const handleChange = (path: string[], value: JSONValue) => {
        setConfig((prev) => {
            if (!prev) return prev;
            return updateByPath(prev, path, value);
        });
    };

    return (
        <div className="page">
            <div className="container">
                <h2>Dynamic JSON Config Editor</h2>

                <label>
                    <input type="checkbox" checked={editable} onChange={() => setEditable(!editable)} />
                    Editable mode
                </label>

                <RenderNode value={config} path={[]} onChange={handleChange} editable={editable} />

                <button onClick={() => console.log(config)}>Submit</button>

                <pre>{JSON.stringify(config, null, 2)}</pre>
            </div>
        </div>
    );
}

export default App;

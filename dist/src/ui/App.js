"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.App = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const HermesSettings_1 = require("./HermesSettings");
const sdk_1 = require("../sdk/sdk");
const sdk = new sdk_1.HarnessSDK();
const App = () => {
    const [task, setTask] = (0, react_1.useState)('');
    const [result, setResult] = (0, react_1.useState)(null);
    const [loading, setLoading] = (0, react_1.useState)(false);
    const [error, setError] = (0, react_1.useState)(null);
    const runTask = async () => {
        setLoading(true);
        setError(null);
        try {
            const res = await sdk.runTask(task);
            setResult(JSON.stringify(res, null, 2));
        }
        catch (e) {
            setError(e.message || 'Error running task');
        }
        finally {
            setLoading(false);
        }
    };
    const [showSettings, setShowSettings] = (0, react_1.useState)(false);
    return ((0, jsx_runtime_1.jsxs)("div", { style: { padding: '1rem', fontFamily: 'Arial, sans-serif' }, children: [(0, jsx_runtime_1.jsx)("h1", { children: "Harness UI" }), (0, jsx_runtime_1.jsxs)("button", { onClick: () => setShowSettings(!showSettings), style: { marginBottom: '0.5rem' }, children: [showSettings ? 'Hide' : 'Show', " Hermes Settings"] }), showSettings && (0, jsx_runtime_1.jsx)(HermesSettings_1.HermesSettings, {}), (0, jsx_runtime_1.jsx)("textarea", { rows: 4, cols: 50, placeholder: "Enter task description", value: task, onChange: (e) => {
                    const target = e.target;
                    setTask(target.value);
                }, style: { width: '100%', marginBottom: '0.5rem' } }), (0, jsx_runtime_1.jsx)("br", {}), (0, jsx_runtime_1.jsx)("button", { onClick: runTask, disabled: loading || !task, children: loading ? 'Running…' : 'Run Task' }), error && (0, jsx_runtime_1.jsx)("p", { style: { color: 'red' }, children: error }), result && ((0, jsx_runtime_1.jsx)("pre", { style: {
                    background: '#f4f4f4',
                    padding: '1rem',
                    marginTop: '1rem',
                    overflowX: 'auto',
                }, children: result }))] }));
};
exports.App = App;

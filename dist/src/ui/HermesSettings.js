"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HermesSettings = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const HermesSettings = () => {
    const [config, setConfig] = (0, react_1.useState)(null);
    const [message, setMessage] = (0, react_1.useState)('');
    (0, react_1.useEffect)(() => {
        fetch('/hermes/status')
            .then((r) => r.json())
            .then((data) => setConfig(data.config))
            .catch((e) => setMessage(`Load error: ${e.message}`));
    }, []);
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setConfig((prev) => prev
            ? {
                ...prev,
                [name]: type === 'checkbox' ? checked : name === 'timeout' || name === 'retryCount' || name === 'confidenceThreshold' ? Number(value) : value,
            }
            : null);
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!config)
            return;
        try {
            const resp = await fetch('/hermes/config', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(config),
            });
            const result = await resp.json();
            if (result.success) {
                setMessage('Hermes configuration updated.');
                setConfig(result.config);
            }
            else {
                setMessage('Update failed.');
            }
        }
        catch (err) {
            setMessage(`Error: ${err.message}`);
        }
    };
    if (!config)
        return (0, jsx_runtime_1.jsx)("div", { children: "Loading Hermes settings\u2026" });
    return ((0, jsx_runtime_1.jsxs)("div", { style: { padding: '1rem', border: '1px solid #ccc', marginTop: '1rem' }, children: [(0, jsx_runtime_1.jsx)("h2", { children: "Hermes Settings" }), (0, jsx_runtime_1.jsxs)("form", { onSubmit: handleSubmit, children: [(0, jsx_runtime_1.jsxs)("label", { children: ["Enabled:", (0, jsx_runtime_1.jsx)("input", { type: "checkbox", name: "enabled", checked: config.enabled, onChange: handleChange })] }), (0, jsx_runtime_1.jsx)("br", {}), (0, jsx_runtime_1.jsxs)("label", { children: ["Base URL:", (0, jsx_runtime_1.jsx)("input", { type: "text", name: "baseUrl", value: config.baseUrl, onChange: handleChange })] }), (0, jsx_runtime_1.jsx)("br", {}), (0, jsx_runtime_1.jsxs)("label", { children: ["API Key:", (0, jsx_runtime_1.jsx)("input", { type: "text", name: "apiKey", value: config.apiKey, onChange: handleChange })] }), (0, jsx_runtime_1.jsx)("br", {}), (0, jsx_runtime_1.jsxs)("label", { children: ["Timeout (ms):", (0, jsx_runtime_1.jsx)("input", { type: "number", name: "timeout", value: config.timeout, onChange: handleChange })] }), (0, jsx_runtime_1.jsx)("br", {}), (0, jsx_runtime_1.jsxs)("label", { children: ["Retry Count:", (0, jsx_runtime_1.jsx)("input", { type: "number", name: "retryCount", value: config.retryCount, onChange: handleChange })] }), (0, jsx_runtime_1.jsx)("br", {}), (0, jsx_runtime_1.jsxs)("label", { children: ["Confidence Threshold:", (0, jsx_runtime_1.jsx)("input", { type: "number", step: "0.01", name: "confidenceThreshold", value: config.confidenceThreshold, onChange: handleChange })] }), (0, jsx_runtime_1.jsx)("br", {}), (0, jsx_runtime_1.jsx)("button", { type: "submit", children: "Save" })] }), message && (0, jsx_runtime_1.jsx)("p", { children: message })] }));
};
exports.HermesSettings = HermesSettings;

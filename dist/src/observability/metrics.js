"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.incCounter = incCounter;
exports.setGauge = setGauge;
exports.observeHistogram = observeHistogram;
exports.getCounter = getCounter;
exports.getGauge = getGauge;
exports.snapshotMetrics = snapshotMetrics;
const counters = new Map();
const gauges = new Map();
function incCounter(name, delta = 1) {
    const next = (counters.get(name) ?? 0) + delta;
    counters.set(name, next);
    return next;
}
function setGauge(name, value) {
    if (!Number.isFinite(value)) {
        throw new Error('Gauge value must be finite');
    }
    gauges.set(name, value);
    return value;
}
function observeHistogram(name, value) {
    return setGauge(`${name}.latest`, value);
}
function getCounter(name) {
    return counters.get(name) ?? 0;
}
function getGauge(name) {
    return gauges.get(name);
}
function snapshotMetrics() {
    return {
        counter: Object.fromEntries(counters.entries()),
        gauge: Object.fromEntries(gauges.entries()),
    };
}

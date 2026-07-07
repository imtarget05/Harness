"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerPreHook = registerPreHook;
exports.registerPostHook = registerPostHook;
exports.runPreHooks = runPreHooks;
exports.runPostHooks = runPostHooks;
const preHooks = [];
const postHooks = [];
function registerPreHook(hook) {
    preHooks.push(hook);
}
function registerPostHook(hook) {
    postHooks.push(hook);
}
async function runPreHooks(context) {
    for (const hook of preHooks) {
        await hook(context);
    }
}
async function runPostHooks(context) {
    for (const hook of postHooks) {
        await hook(context);
    }
}

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const orchestrator_1 = require("../src/orchestrator");
const client_1 = require("../src/hermes/client");
const config_1 = require("../src/config");
// Mock the entire module
jest.mock('../src/hermes/client');
// Get a handle to the mocked constructor
const MockedHermesClient = client_1.HermesClient;
describe('Orchestrator Hermes integration', () => {
    const taskRequest = { input: 'write a node script' };
    beforeEach(() => {
        // Clear mock instances and calls before each test
        MockedHermesClient.mockClear();
        // Reset config to defaults
        config_1.hermesConfig.enabled = true;
        config_1.hermesConfig.confidenceThreshold = 0.7;
    });
    test('Happy path – Hermes returns high confidence decision', async () => {
        const decision = {
            selectedAgent: 'hermesAgent',
            explanation: 'Hermes chose agent',
            confidence: 0.9,
        };
        // Mock the route method for this specific test
        const mockRoute = jest.fn().mockResolvedValue(decision);
        MockedHermesClient.mockImplementation(() => ({
            route: mockRoute,
        }));
        const orch = new orchestrator_1.Orchestrator();
        const result = await orch.handle(taskRequest);
        expect(result).toMatchObject(decision);
        expect(mockRoute).toHaveBeenCalledTimes(1);
    });
    test('Hermes error – fallback to rule router', async () => {
        // Mock the route method to throw an error
        const mockRoute = jest.fn().mockRejectedValue(new Error('Network error'));
        MockedHermesClient.mockImplementation(() => ({
            route: mockRoute,
        }));
        const orch = new orchestrator_1.Orchestrator();
        const result = await orch.handle(taskRequest);
        // rule router maps domain (default) to defaultAgent
        expect(result.selectedAgent).toBe('defaultAgent');
        expect(result.explanation).toContain('Rule router');
        expect(mockRoute).toHaveBeenCalledTimes(1);
    });
    test('Hermes low confidence – fallback to rule router', async () => {
        const lowConfDecision = {
            selectedAgent: 'hermesAgent',
            explanation: 'Low confidence',
            confidence: 0.5,
        };
        // Mock the route method to return a low-confidence decision
        const mockRoute = jest.fn().mockResolvedValue(lowConfDecision);
        MockedHermesClient.mockImplementation(() => ({
            route: mockRoute,
        }));
        const orch = new orchestrator_1.Orchestrator();
        const result = await orch.handle(taskRequest);
        expect(result.selectedAgent).toBe('defaultAgent');
        expect(result.explanation).toContain('Rule router');
        expect(mockRoute).toHaveBeenCalledTimes(1);
    });
    test('Hermes disabled – direct fallback', async () => {
        config_1.hermesConfig.enabled = false;
        const mockRoute = jest.fn();
        MockedHermesClient.mockImplementation(() => ({
            route: mockRoute,
        }));
        const orch = new orchestrator_1.Orchestrator();
        const result = await orch.handle(taskRequest);
        expect(result.selectedAgent).toBe('defaultAgent');
        // Ensure HermesClient was not even called
        expect(mockRoute).not.toHaveBeenCalled();
    });
});

// Mock implementation for manual browser control
export async function manualBrowser(action?: string, options?: unknown) {
    if (!action) {
        throw new Error('action is missing');
    }
}
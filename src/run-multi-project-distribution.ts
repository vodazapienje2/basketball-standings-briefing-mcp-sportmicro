// Mock implementation for running multi-project distribution
export async function runMultiProjectDistribution(projects?: unknown[]) {
    if (!projects) {
        throw new Error('No projects provided');
    }
}
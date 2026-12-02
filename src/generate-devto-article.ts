// Mock implementation for generating dev.to article
export async function generateDevtoArticle(project: { devto?: unknown }) {
    if (project.devto === undefined) {
        throw new Error('project.devto is undefined');
    }
}
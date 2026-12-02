// Mock implementation for GitHub publishing
export async function githubPublish(article?: { title?: string; body?: string }) {
    if (!article) {
        throw new Error('article is missing');
    }
}
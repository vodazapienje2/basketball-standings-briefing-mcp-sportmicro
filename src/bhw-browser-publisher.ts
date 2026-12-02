// Mock implementation
export async function browserPublish(content?: unknown) {
    if (!content) {
        throw new Error('Content is missing');
    }
}
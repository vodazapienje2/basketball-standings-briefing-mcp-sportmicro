// Mock implementation for bhw-publish
export async function publishDraft(draft?: { title?: string }) {
    if (draft === undefined) {
        throw new Error('draft is undefined');
    }
    if (draft.title === undefined) {
        throw new Error('draft.title is undefined');
    }
}
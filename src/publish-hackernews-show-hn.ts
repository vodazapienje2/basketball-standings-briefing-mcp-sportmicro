// Mock implementation of configuring post
export async function publishHackerNewsShowHN(configuredPost?: { title: string; text: string }) {
    if (!configuredPost) {
        throw new Error('configuredPost is undefined');
    }
}
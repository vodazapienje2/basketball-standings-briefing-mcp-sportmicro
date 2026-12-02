// Mock implementation for generating GitHub projects
export async function generateGithubProjects(githubRequest: { project?: unknown }) {
    if (!githubRequest.project) {
        throw new Error('project is missing');
    }
}
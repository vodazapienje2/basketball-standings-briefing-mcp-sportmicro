import { SportmicroClient } from '@modelcontextprotocol/sdk';

class SportmicroClientWrapper {
    private client: SportmicroClient;

    constructor(apiKey: string) {
        this.client = new SportmicroClient(apiKey);
    }

    public async getStandings() {
        try {
            const response = await this.client.getStandings();
            if (!response) {
                throw new Error('Received null or undefined response from API');
            }
            return response;
        } catch (error) {
            throw new Error('Failed to fetch standings: ' + error.message);
        }
    }
}

export default SportmicroClientWrapper;
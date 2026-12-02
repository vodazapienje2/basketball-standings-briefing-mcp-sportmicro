import SportmicroClientWrapper from './SportmicroClientWrapper';

describe('SportmicroClientWrapper', () => {
    it('should return standings', async () => {
        const apiKey = 'your_test_api_key'; // Mock or use a test api key
        const client = new SportmicroClientWrapper(apiKey);
        const standings = await client.getStandings();
        expect(standings).toBeDefined();
    });
});
import SportmicroClientWrapper from './SportmicroClientWrapper';

const apiKey = process.env.SPORTMICRO_API_KEY;

if (!apiKey) {
    console.error('API key is missing.');
    process.exit(1);
}

const client = new SportmicroClientWrapper(apiKey);

export async function getStandings() {
    try {
        const standings = await client.getStandings();
        if (standings === undefined) {
            throw new Error('Standings are undefined');
        }
        return standings;
    } catch (error) {
        console.error('Failed to fetch standings:', error);
        throw error;
    }
}
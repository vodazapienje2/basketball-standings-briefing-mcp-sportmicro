import { SportmicroClient } from '@modelcontextprotocol/sdk';

const apiKey = process.env.SPORTMICRO_API_KEY;

if (!apiKey) {
    console.error('API key is missing.');
    process.exit(1);
}

const client = new SportmicroClient(apiKey);

async function getStandings() {
    try {
        const response = await client.getStandings();
        if (!response) {
            throw new Error('Received null or undefined response from API');
        }
        console.log(response);
    } catch (error) {
        console.error('Failed to fetch standings:', error);
    }
}

getStandings();
import { getStandings } from './getStandings';

describe('getStandings', () => {
    it('should return standings from Sportmicro API', async () => {
        await expect(getStandings()).resolves.not.toThrow();
    });
});
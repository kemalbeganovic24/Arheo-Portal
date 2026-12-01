import { SITES, getPeriod, PERIODS } from './sites';

// Pokreni sa: npm test
describe('podaci o nalazištima', () => {
    test('svaki ID je jedinstven', () => {
        const ids = SITES.map((s) => s.id);
        expect(new Set(ids).size).toBe(ids.length);
    });

    test.each(SITES.map((s) => [s.name, s]))('%s ima ispravne podatke', (_, s) => {
        expect(s.name).toBeTruthy();
        expect(s.description).toBeTruthy();
        expect(s.yearFrom).toBeLessThanOrEqual(s.yearTo);
        // koordinate moraju biti u široj okolini Viteza
        expect(s.coords[0]).toBeGreaterThan(44.0);
        expect(s.coords[0]).toBeLessThan(44.3);
        expect(s.coords[1]).toBeGreaterThan(17.6);
        expect(s.coords[1]).toBeLessThan(18.0);
        expect(PERIODS.map((p) => p.key)).toContain(getPeriod(s));
    });
});

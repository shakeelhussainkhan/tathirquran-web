import { MetadataRoute } from 'next';

const IMPORTANT_AYAHS: [number, number][] = [
  [1,1],[1,2],[1,3],[1,4],[1,5],[1,6],[1,7], // Al-Fatiha
  [2,255],[2,256],[2,286], // Al-Baqarah key ayahs
  [3,61], // Mubahala
  [5,3],[5,55], // Eid al-Ghadeer, Ayah of Wilayah
  [33,33], // Ayah of Purification
  [36,1], // Ya-Sin
  [55,1], // Al-Rahman
  [67,1], // Al-Mulk
  [97,1], // Al-Qadr
  [108,1],[112,1],[112,2],[112,3],[112,4], // Al-Kawthar, Al-Ikhlas
];

// Ayah count per surah, in surah order (index 0 = Surah 1).
// Source: the `ayah_count` column of the project's own `surahs` table
// (the same data the site renders from), verified 2026-12-30 —
// 114 surahs, summing to 6,236 ayahs.
const AYAH_COUNTS: number[] = [
  7, 286, 200, 176, 120, 165, 206, 75, 129, 109,
  123, 111, 43, 52, 99, 128, 111, 110, 98, 135,
  112, 78, 118, 64, 77, 227, 93, 88, 69, 60,
  34, 30, 73, 54, 45, 83, 182, 88, 75, 85,
  54, 53, 89, 59, 37, 35, 38, 29, 18, 45,
  60, 49, 62, 55, 78, 96, 29, 22, 24, 13,
  14, 11, 11, 18, 12, 12, 30, 52, 52, 44,
  28, 28, 20, 56, 40, 31, 50, 40, 46, 42,
  29, 19, 36, 25, 22, 17, 19, 26, 30, 20,
  15, 21, 11, 8, 8, 19, 5, 8, 8, 11,
  11, 8, 3, 9, 5, 4, 7, 3, 6, 3,
  5, 4, 5, 6,
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.tathirquran.com';
  const now = new Date();

  const importantKeys = new Set(IMPORTANT_AYAHS.map(([s, a]) => `${s}/${a}`));

  // Every ayah page: /ayah/<surah>/<ayah> for all 6,236 ayahs.
  // Important ayahs are listed separately below at a higher priority,
  // so they are skipped here to avoid duplicate URLs.
  const allAyahs: MetadataRoute.Sitemap = [];
  AYAH_COUNTS.forEach((count, i) => {
    const surah = i + 1;
    for (let ayah = 1; ayah <= count; ayah++) {
      if (importantKeys.has(`${surah}/${ayah}`)) continue;
      allAyahs.push({
        url: `${baseUrl}/ayah/${surah}/${ayah}`,
        lastModified: now,
        changeFrequency: 'monthly',
        priority: 0.5,
      });
    }
  });

  return [
    { url: baseUrl, lastModified: now, changeFrequency: 'daily', priority: 1 },
    { url: `${baseUrl}/archive`, lastModified: now, changeFrequency: 'daily', priority: 0.8 },
    { url: `${baseUrl}/search`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/privacy`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/terms`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    ...IMPORTANT_AYAHS.map(([s, a]) => ({
      url: `${baseUrl}/ayah/${s}/${a}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    ...allAyahs,
  ];
}

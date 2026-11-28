// AngkaNusa — Indonesia in Numbers. All figures are published headline statistics
// from Badan Pusat Statistik (BPS) and are labelled with their year and series
// wherever they appear. Series run 2015-2024 unless a view says otherwise.

export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

export const SERIES = {
  growth: {
    label: "GDP growth",
    unit: "% per year",
    values: [4.88, 5.03, 5.07, 5.17, 5.02, -2.07, 3.7, 5.31, 5.05, 5.03],
    note: "Real GDP growth, BPS. The 2020 dip is the pandemic contraction; growth has held near 5% since.",
  },
  inflation: {
    label: "Inflation",
    unit: "% year on year, December",
    values: [3.35, 3.02, 3.61, 3.13, 2.72, 1.68, 1.87, 5.51, 2.61, 1.57],
    note: "Consumer price inflation, December year-on-year, BPS. The 2022 spike follows subsidised fuel price adjustments.",
  },
  poverty: {
    label: "Poverty rate",
    unit: "% of population, March",
    values: [11.22, 10.86, 10.12, 9.82, 9.41, 9.78, 10.14, 9.54, 9.36, 9.03],
    note: "Share of the population below the national poverty line, March survey, BPS. March 2024 is the lowest in the series.",
  },
  unemployment: {
    label: "Unemployment",
    unit: "% of labour force, August",
    values: [6.18, 5.61, 5.5, 5.3, 5.23, 7.07, 6.49, 5.86, 5.32, 4.91],
    note: "Open unemployment rate (TPT), August labour force survey, BPS. August 2024 is the lowest rate in a decade.",
  },
  population: {
    label: "Population",
    unit: "millions, mid-year",
    values: [255.5, 258.7, 261.9, 265.0, 268.1, 270.2, 272.7, 275.8, 278.7, 281.6],
    note: "Mid-year population estimates, BPS; 2020 is the census count. Indonesia is the world's fourth most populous country.",
  },
};

export const KPI = [
  { label: "Population", value: "281.6 M", sub: "mid-year 2024 · BPS" },
  { label: "GDP", value: "Rp 22,139 T", sub: "current prices, 2024 · BPS" },
  { label: "GDP per capita", value: "Rp 78.6 M", sub: "2024 · BPS" },
  { label: "GDP growth", value: "5.03%", sub: "2024 · BPS" },
  { label: "Inflation", value: "1.57%", sub: "Dec 2024, y/y · BPS" },
  { label: "Poverty rate", value: "9.03%", sub: "March 2024 · BPS" },
  { label: "Unemployment", value: "4.91%", sub: "August 2024 · BPS" },
  { label: "Human Development Index", value: "75.02", sub: "2024, BPS scale" },
  { label: "Life expectancy", value: "73.9 yrs", sub: "2024 · BPS" },
  { label: "Gini ratio", value: "0.379", sub: "March 2024 · BPS" },
];

// GDP by industry, share of GDP at current prices, 2024 (BPS).
export const SECTORS = [
  { name: "Manufacturing", share: 18.98 },
  { name: "Wholesale & retail trade", share: 12.94 },
  { name: "Agriculture & fisheries", share: 12.61 },
  { name: "Construction", share: 10.4 },
  { name: "Mining & quarrying", share: 8.82 },
  { name: "Transport & warehousing", share: 6.27 },
  { name: "Information & communication", share: 4.02 },
  { name: "Financial services", share: 3.89 },
  { name: "Public administration", share: 3.32 },
  { name: "Other industries", share: 18.75 },
];

// The ten largest provinces by population, 2020 census (BPS).
export const PROVINCES = [
  { name: "West Java", capital: "Bandung", population: 48274162, area: 35378 },
  { name: "East Java", capital: "Surabaya", population: 40665696, area: 47760 },
  { name: "Central Java", capital: "Semarang", population: 36516035, area: 32801 },
  { name: "North Sumatra", capital: "Medan", population: 14799361, area: 72981 },
  { name: "Banten", capital: "Serang", population: 11904562, area: 9663 },
  { name: "DKI Jakarta", capital: "Jakarta", population: 10562088, area: 664 },
  { name: "South Sulawesi", capital: "Makassar", population: 9073509, area: 46717 },
  { name: "Lampung", capital: "Bandar Lampung", population: 9007848, area: 34624 },
  { name: "South Sumatra", capital: "Palembang", population: 8467432, area: 91592 },
  { name: "Riau", capital: "Pekanbaru", population: 6494087, area: 87024 },
];

export const FACTS = [
  {
    title: "An economy back at its cruising speed",
    body: "After contracting 2.07% in 2020, Indonesia grew 5.31% in 2022 and has held close to 5% since — the same pace it kept in the five years before the pandemic.",
  },
  {
    title: "Poverty at a record low",
    body: "The March 2024 poverty rate of 9.03% is the first reading below 9.1% in the modern series, down from 11.22% in 2015 despite the pandemic setback in 2020-2021.",
  },
  {
    title: "Half the country on one island",
    body: "Java's six provinces hold about 56% of the population. West Java alone, with 48.3 million people in the 2020 census, would rank among the 30 largest countries in the world.",
  },
  {
    title: "Prices calmer than they have been in years",
    body: "Inflation ended 2024 at 1.57% year-on-year, the lowest December reading in the series shown here and inside Bank Indonesia's 1.5-3.5% target band.",
  },
];

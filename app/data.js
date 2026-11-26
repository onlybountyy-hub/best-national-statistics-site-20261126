/* Statistics Indonesia — data layer.
   Every indicator is an object with value, year, unit and source.
   All figures are BPS (Statistics Indonesia) releases or BPS figures as
   republished by the World Bank / Ministry of Energy and Mineral Resources.
   Vintage is shown on every chart; nothing here is estimated by this site. */
"use strict";

const BPS = {
  source: "BPS — Statistics Indonesia",
  population: {
    total2024: { value: 283.5, year: 2024, unit: "million people", source: "BPS" },
    total2025: { value: 286.0, year: 2025, unit: "million people", source: "BPS estimate" },
    total2026: { value: 287.0, year: 2026, unit: "million people", source: "BPS estimate" },
    census2020: { value: 270.2, year: 2020, unit: "million people", source: "BPS, 2020 Census" },
    under15: { value: 24.6, year: 2024, unit: "% of population", source: "BPS" },
    age65plus: { value: 7.3, year: 2024, unit: "% of population", source: "BPS" },
    fertility: { value: 2.13, year: 2023, unit: "children per woman", source: "BPS" },
    trend: [
      { year: 2020, value: 270.2 }, { year: 2021, value: 273.9 },
      { year: 2022, value: 277.4 }, { year: 2023, value: 280.7 },
      { year: 2024, value: 283.5 }, { year: 2025, value: 286.0 },
      { year: 2026, value: 287.0 }
    ],
    ageBands: [
      { band: "0-14 years", share: 24.6 },
      { band: "15-64 years", share: 68.1 },
      { band: "65+ years", share: 7.3 }
    ],
    islandShare2020: [
      { region: "Java", share: 56.1 },
      { region: "Sumatra", share: 21.7 },
      { region: "Sulawesi", share: 7.4 },
      { region: "Kalimantan", share: 6.2 },
      { region: "Bali and Nusa Tenggara", share: 5.6 },
      { region: "Maluku and Papua", share: 3.1 }
    ]
  },
  economy: {
    gdpNominal2024: { value: 1396, year: 2024, unit: "US$ billion", source: "BPS / World Bank" },
    gdpPerCapita2024: { value: 4958, year: 2024, unit: "US$ per person", source: "BPS / World Bank" },
    gdpPerCapita2025: { value: 5083, year: 2025, unit: "US$ per person", source: "BPS" },
    growth: [
      { year: 2020, value: -2.07 }, { year: 2021, value: 3.70 },
      { year: 2022, value: 5.31 }, { year: 2023, value: 5.05 },
      { year: 2024, value: 5.03 }, { year: 2025, value: 5.11 }
    ],
    gdpLevel: [
      { year: 2020, value: 1059 }, { year: 2021, value: 1187 },
      { year: 2022, value: 1319 }, { year: 2023, value: 1371 },
      { year: 2024, value: 1396 }
    ],
    sectors2025: [
      { sector: "Manufacturing", share: 19.07 },
      { sector: "Wholesale and retail trade", share: 13.17 },
      { sector: "Agriculture, forestry and fishing", share: 13.10 },
      { sector: "Construction", share: 9.83 },
      { sector: "Mining and quarrying", share: 8.75 },
      { sector: "All other sectors", share: 36.08 }
    ],
    broad2024: [
      { sector: "Agriculture", share: 12.6 },
      { sector: "Industry", share: 39.3 },
      { sector: "Services", share: 43.8 }
    ],
    inflation: [
      { year: 2020, value: 1.68 }, { year: 2021, value: 1.87 },
      { year: 2022, value: 5.51 }, { year: 2023, value: 2.61 },
      { year: 2024, value: 1.57 }, { year: 2026, value: 3.28 }
    ]
  },
  labour: {
    unemploymentFeb2025: { value: 4.76, year: 2025, unit: "% of labour force", source: "BPS, Feb 2025" },
    labourForce2024: { value: 143.1, year: 2024, unit: "million people", source: "BPS" },
    participation: { value: 69.0, year: 2024, unit: "% of working-age population", source: "BPS, approx." },
    unemployment: [
      { year: 2020, value: 7.07 }, { year: 2021, value: 6.49 },
      { year: 2022, value: 5.86 }, { year: 2023, value: 5.32 },
      { year: 2024, value: 4.91 }, { year: 2025, value: 4.76 }
    ],
    employmentBySector: [
      { sector: "Services", share: 50.2 },
      { sector: "Agriculture", share: 27.3 },
      { sector: "Industry", share: 22.5 }
    ]
  },
  poverty: {
    rateSep2024: { value: 8.57, year: 2024, unit: "% of population", source: "BPS, Sep 2024" },
    rateMar2026: { value: 8.07, year: 2026, unit: "% of population", source: "BPS, Mar 2026" },
    peopleSep2024: { value: 24.06, year: 2024, unit: "million people", source: "BPS, Sep 2024" },
    giniMar2026: { value: 0.368, year: 2026, unit: "Gini ratio", source: "BPS, Mar 2026" },
    trend: [
      { year: 2018, value: 9.66 }, { year: 2019, value: 9.22 },
      { year: 2020, value: 10.19 }, { year: 2021, value: 9.71 },
      { year: 2022, value: 9.57 }, { year: 2023, value: 9.36 },
      { year: 2024, value: 8.57 }, { year: 2026, value: 8.07 }
    ],
    highestProvince: { province: "Papua", value: 26.80, year: 2024, unit: "%", source: "BPS" }
  },
  development: {
    hdi2024: { value: 75.02, year: 2024, unit: "HDI points", source: "BPS" },
    hdi2025: { value: 75.90, year: 2025, unit: "HDI points", source: "BPS" },
    hdi2023: { value: 74.39, year: 2023, unit: "HDI points", source: "BPS" },
    lifeExpectancy2024: { value: 74.15, year: 2024, unit: "years", source: "BPS" },
    lifeExpectancy2025: { value: 74.47, year: 2025, unit: "years", source: "BPS" },
    expectedSchooling2024: { value: 13.21, year: 2024, unit: "years", source: "BPS" },
    expectedSchooling2025: { value: 13.30, year: 2025, unit: "years", source: "BPS" },
    meanSchooling2024: { value: 8.85, year: 2024, unit: "years", source: "BPS" },
    meanSchooling2025: { value: 9.07, year: 2025, unit: "years", source: "BPS" },
    expenditure2024: { value: 12341000, year: 2024, unit: "rupiah per person per year", source: "BPS" },
    hdiHighest: { province: "DKI Jakarta", value: 84.15, year: 2024, source: "BPS" },
    hdiLowest: { province: "Highland Papua", value: 54.91, year: 2024, source: "BPS" }
  },
  trade: {
    exports2024: { value: 264.7, year: 2024, unit: "US$ billion", source: "BPS, goods" },
    imports2024: { value: 233.7, year: 2024, unit: "US$ billion", source: "BPS, goods" },
    surplus2024: { value: 31.0, year: 2024, unit: "US$ billion", source: "BPS, goods" },
    exports2023: { value: 258.8, year: 2023, unit: "US$ billion", source: "BPS, goods" },
    imports2023: { value: 221.9, year: 2023, unit: "US$ billion", source: "BPS, goods" },
    series: [
      { year: 2020, exports: 163.2, imports: 141.6 },
      { year: 2021, exports: 231.6, imports: 196.2 },
      { year: 2022, exports: 291.9, imports: 237.4 },
      { year: 2023, exports: 258.8, imports: 221.9 },
      { year: 2024, exports: 264.7, imports: 233.7 }
    ],
    topExports2024: [
      { group: "Mineral fuels and oils", share: 20.8 },
      { group: "Animal and vegetable fats and oils", share: 11.7 },
      { group: "Iron and steel", share: 8.6 }
    ],
    topImports2024: [
      { group: "Mineral fuels and oils", share: 17.4 },
      { group: "Machinery and mechanical appliances", share: 14.3 },
      { group: "Electrical machinery and equipment", share: 11.6 }
    ]
  },
  tourism: {
    arrivals2024: { value: 13.90, year: 2024, unit: "million visits", source: "BPS" },
    arrivals2025: { value: 15.39, year: 2025, unit: "million visits", source: "BPS, provisional" },
    arrivals2019: { value: 16.11, year: 2019, unit: "million visits", source: "BPS" },
    receipts2024: { value: 16.7, year: 2024, unit: "US$ billion", source: "BPS" },
    avgSpend2024: { value: 1391, year: 2024, unit: "US$ per visit", source: "BPS" },
    arrivals: [
      { year: 2019, value: 16.11 }, { year: 2020, value: 4.05 },
      { year: 2021, value: 1.56 }, { year: 2022, value: 5.89 },
      { year: 2023, value: 11.68 }, { year: 2024, value: 13.90 },
      { year: 2025, value: 15.39 }
    ],
    topSource2024: { country: "Malaysia", value: 2.28, year: 2024, unit: "million visits", source: "BPS" },
    bali2024: { value: 6.3, year: 2024, unit: "million visits", source: "BPS Bali" }
  },
  energy: {
    electrification2024: { value: 99.83, year: 2024, unit: "% of households", source: "Ministry of Energy and Mineral Resources" },
    electrificationTrend: [
      { year: 2019, value: 98.89 }, { year: 2021, value: 99.45 },
      { year: 2023, value: 99.78 }, { year: 2024, value: 99.83 }
    ],
    generation2024: { value: 372, year: 2024, unit: "TWh", source: "Ember / Energy Institute" },
    capacity2024: { value: 100.6, year: 2024, unit: "GW", source: "Ministry of Energy and Mineral Resources" },
    generationMix2024: [
      { source: "Coal", share: 61.5 },
      { source: "Gas", share: 18.5 },
      { source: "Hydro", share: 7.3 },
      { source: "Bioenergy", share: 5.7 },
      { source: "Other renewables", share: 4.5 },
      { source: "Oil", share: 1.9 }
    ],
    primaryMix2024: [
      { source: "Coal", share: 40.4 },
      { source: "Oil", share: 28.8 },
      { source: "Gas", share: 16.2 },
      { source: "New and renewable energy", share: 14.7 }
    ],
    renewableShare2024: { value: 18.1, year: 2024, unit: "% of electricity", source: "Ember" },
    co2PerKwh2024: { value: 680, year: 2024, unit: "gCO2 per kWh", source: "Ember" },
    co2World2024: { value: 458, year: 2024, unit: "gCO2 per kWh", source: "Ember" },
    plnHouseholds: [
      { province: "Central Papua", value: 35.67 },
      { province: "Highland Papua", value: 20.78 }
    ],
    distributed2024: { value: 306219, year: 2024, unit: "GWh", source: "BPS" }
  }
};

import { Composition } from 'remotion';
import { BarChart } from './BarChart';

export const RemotionRoot = () => {
  return (
    <>
      <Composition
        id="BarChart"
        component={BarChart}
        durationInFrames={180}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          salesData: [
            { year: 2016, usd: 215.6, jpy: 32.34 },
            { year: 2017, usd: 229.2, jpy: 34.38 },
            { year: 2018, usd: 265.6, jpy: 39.84 },
            { year: 2019, usd: 260.2, jpy: 39.03 },
            { year: 2020, usd: 274.5, jpy: 41.18 },
            { year: 2021, usd: 365.8, jpy: 54.87 },
            { year: 2022, usd: 394.0, jpy: 59.10 },
            { year: 2023, usd: 383.0, jpy: 57.45 },
            { year: 2024, usd: 391.0, jpy: 58.65 }
          ]
        }}
      />
    </>
  );
};

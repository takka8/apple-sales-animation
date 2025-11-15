import { useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';

export const BarChart = ({ salesData }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 1ドル=150円で計算
  const exchangeRate = 150;
  const maxValue = Math.max(...salesData.map(d => d.usd * exchangeRate));

  return (
    <div
      style={{
        backgroundColor: '#6366f1',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: 'Arial, sans-serif',
        padding: '60px',
      }}
    >
      {/* タイトル */}
      <div
        style={{
          fontSize: '80px',
          fontWeight: 'bold',
          color: 'white',
          marginBottom: '60px',
          opacity: interpolate(frame, [0, 20], [0, 1], {
            extrapolateRight: 'clamp',
          }),
        }}
      >
         Apple社 年間売上推移 (2016-2024)
      </div>

      {/* チャートコンテナ */}
      <div
        style={{
          backgroundColor: 'white',
          borderRadius: '30px',
          padding: '80px',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
          width: '90%',
          height: '70%',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-around',
          position: 'relative',
          borderBottom: '6px solid #333',
          borderLeft: '6px solid #333',
        }}
      >
        {salesData.map((data, index) => {
          // 各バーのアニメーション開始フレーム（少しずつずらす）
          const startFrame = 30 + index * 5;

          // スプリングアニメーション
          const barHeight = spring({
            frame: frame - startFrame,
            fps,
            config: {
              damping: 12,
              stiffness: 100,
              mass: 0.5,
            },
          });

          const yenValue = data.usd * exchangeRate;
          const heightPercent = (yenValue / maxValue) * 100;
          const currentHeight = barHeight * heightPercent;

          // 値のフェードイン
          const valueOpacity = interpolate(
            frame,
            [startFrame + 30, startFrame + 40],
            [0, 1],
            {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }
          );

          return (
            <div
              key={data.year}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                width: '9%',
                height: '100%',
                position: 'relative',
              }}
            >
              {/* バー */}
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end',
                }}
              >
                <div
                  style={{
                    width: '100%',
                    height: `${currentHeight}%`,
                    background: 'linear-gradient(180deg, #667eea 0%, #764ba2 100%)',
                    borderRadius: '15px 15px 0 0',
                    position: 'relative',
                    boxShadow: '0 -5px 20px rgba(102, 126, 234, 0.4)',
                  }}
                >
                  {/* 値の表示 */}
                  <div
                    style={{
                      position: 'absolute',
                      top: '-50px',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      fontSize: '28px',
                      fontWeight: 'bold',
                      color: '#667eea',
                      opacity: valueOpacity,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {(yenValue / 1000).toFixed(2)}兆円
                  </div>
                </div>
              </div>

              {/* 年の表示 */}
              <div
                style={{
                  marginTop: '20px',
                  fontSize: '32px',
                  fontWeight: 'bold',
                  color: '#333',
                }}
              >
                {data.year}
              </div>
            </div>
          );
        })}
      </div>

      {/* 下部のテキスト */}
      <div
        style={{
          marginTop: '40px',
          fontSize: '36px',
          color: 'white',
          opacity: interpolate(frame, [150, 170], [0, 1], {
            extrapolateRight: 'clamp',
          }),
        }}
      >
        売上単位: 兆円（1ドル=150円で換算）
      </div>
    </div>
  );
};

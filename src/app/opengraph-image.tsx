import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Raunak Shukla: founder of SYINQ, product designer, works with AI agents';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '72px 80px', background: '#1e2b29', color: '#e4e9e3', fontFamily: 'sans-serif' }}>
        <div style={{ display: 'flex', width: 120, height: 14, borderRadius: 999, background: '#f2c53d' }} />
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 112, fontWeight: 800, lineHeight: 0.9, letterSpacing: -3 }}>Raunak Shukla</div>
          <div style={{ marginTop: 28, fontSize: 38, color: '#a7b8b3' }}>Founder of SYINQ. Product designer. Works with AI agents.</div>
        </div>
        <div style={{ display: 'flex', fontSize: 26, color: '#f2c53d' }}>rsworks.in@gmail.com</div>
      </div>
    ),
    size,
  );
}

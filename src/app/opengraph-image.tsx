import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Raunak Shukla: founder of SYINQ, product design and AI automation';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '72px 80px', background: '#0b0f0e', color: '#e4e9e3', fontFamily: 'sans-serif' }}>
        <div style={{ display: 'flex', width: 120, height: 14, borderRadius: 999, background: '#f2d43d' }} />
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 112, fontWeight: 800, lineHeight: 0.9, letterSpacing: -3 }}>Raunak Shukla</div>
          <div style={{ marginTop: 28, fontSize: 38, color: '#a7b8b3' }}>Founder of SYINQ. Product design and AI automation.</div>
        </div>
        <div style={{ display: 'flex', fontSize: 26, color: '#f2d43d' }}>rsworks.in@gmail.com</div>
      </div>
    ),
    size,
  );
}

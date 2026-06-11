import { ImageResponse } from 'next/og';

export const size = {
  width: 512,
  height: 512,
};

export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 80,
          background: 'black',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#FFB800',
          borderRadius: '20%',
          border: '12px solid #FFB800',
          fontWeight: 'bold',
        }}
      >
        <span style={{ fontSize: 120 }}>ROY</span>
        <span style={{ fontSize: 80 }}>TV</span>
      </div>
    ),
    { ...size }
  );
}

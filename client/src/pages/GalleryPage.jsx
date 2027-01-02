import React, { useState } from 'react';

const images = Object.values(
  import.meta.glob('../assets/gallery/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}', {
    eager: true,
    import: 'default',
  })
);

export default function GalleryPage() {
  const [selected, setSelected] = useState(null);

  return (
    <div style={{ padding: '40px 20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center' }}>SETU IAS Gallery</h1>
      <p style={{ textAlign: 'center', marginBottom: '30px' }}>
        Classroom, Mock Interview ani Events che photo
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '16px' }}>
        {images.map((src, i) => (
          <img
            key={i}
            src={src}
            alt={'Gallery ' + (i + 1)}
            loading="lazy"
            onClick={() => setSelected(src)}
            style={{ width: '100%', height: '240px', objectFit: 'cover', borderRadius: '12px', cursor: 'pointer' }}
          />
        ))}
      </div>

      {selected && (
        <div
          onClick={() => setSelected(null)}
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.9)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999, padding: '20px' }}
        >
          <img src={selected} alt="Gallery" style={{ maxWidth: '100%', maxHeight: '100%', borderRadius: '12px' }} />
        </div>
      )}
    </div>
  );
}

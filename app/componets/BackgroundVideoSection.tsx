'use client';

import React from 'react';

export default function BackgroundVideoSection() {
  return (
<div>
      <video
        className="absolute top-0 pt-15 left-0 w-full h-full object-cover brightness-40 z-0"
        autoPlay
        muted
        loop
      >
        <source src="/sample.mp4" type="video/mp4" />
      </video>

</div>
  );
};
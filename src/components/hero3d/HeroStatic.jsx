import { memo, useState } from 'react';

// Static stand-in for the 3D hero: used when WebGL is unavailable, the device
// reports a low frame rate, or the visitor asked for reduced motion.
const HeroStatic = memo(function HeroStatic({ darkMode, variant }) {
  const [posterFailed, setPosterFailed] = useState(false);
  const mobile = variant === 'mobile';
  const poster = mobile
    ? darkMode
      ? '/hero-static-dark-mobile.webp'
      : '/hero-static-light-mobile.webp'
    : darkMode
      ? '/hero-static-dark.webp'
      : '/hero-static-light.webp';

  return (
    <div className="relative h-full w-full overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-gradient-mesh" />
      <div
        className="absolute inset-x-0 bottom-0 h-[92%] bg-gradient-to-t from-accent/25 via-purple-500/10 to-transparent"
        style={{ filter: 'blur(40px)' }}
      />
      <img
        src="/portrait.webp"
        alt=""
        className="absolute bottom-0 left-1/2 h-[92%] w-auto -translate-x-1/2 object-contain"
      />
      {!posterFailed && (
        <img
          src={poster}
          alt=""
          onError={() => setPosterFailed(true)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
    </div>
  );
});

export default HeroStatic;

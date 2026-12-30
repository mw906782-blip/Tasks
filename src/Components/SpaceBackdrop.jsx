const WavePath = () => {
  return (
    <>
      <svg
        viewBox="0 0 1200 180"
        preserveAspectRatio="none"
        className="wave-svg"
      >
        <path d="M0,90 Q300,15 600,90 T1200,90 L1200,180 L0,180 Z" />
      </svg>
    </>
  );
};

const SpaceBackdrop = () => {
  return (
    <>
      <div className="space-backdrop" aria-hidden="true">
        <div className="starfield" />

        <div className="crescent-moon" />

        <span className="shooting-star shooting-star-1" />
        <span className="shooting-star shooting-star-2" />
        <span className="shooting-star shooting-star-3" />
        <span className="shooting-star shooting-star-4" />
        <span className="shooting-star shooting-star-5" />
        <span className="shooting-star shooting-star-6" />
        <span className="shooting-star shooting-star-7" />
        <span className="shooting-star shooting-star-8" />

        <div className="waves-wrap">
          <div className="wave-layer wave-back">
            <WavePath />
            <WavePath />
          </div>
          <div className="wave-layer wave-mid">
            <WavePath />
            <WavePath />
          </div>
          <div className="wave-layer wave-front">
            <WavePath />
            <WavePath />
          </div>
        </div>
      </div>
    </>
  );
};

export default SpaceBackdrop;

const SETS = {
  technician: { widths: [640, 960, 1152, 1600], w: 1152, h: 864 },
  "locked-out": { widths: [640, 960, 1280, 1920], w: 1280, h: 720 },
  "msp-lead": { widths: [640, 960, 1152, 1600], w: 1152, h: 864 },
};

const srcset = (name, ext) =>
  SETS[name].widths.map((w) => `/images/home/${name}-${w}.${ext} ${w}w`).join(", ");

export default function Photo({ name, alt, sizes, priority = false, className = "", style }) {
  const set = SETS[name];
  return (
    <picture>
      <source type="image/avif" srcSet={srcset(name, "avif")} sizes={sizes} />
      <source type="image/webp" srcSet={srcset(name, "webp")} sizes={sizes} />
      <img
        src={`/images/home/${name}-960.webp`}
        width={set.w}
        height={set.h}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding={priority ? "sync" : "async"}
        className={className}
        style={style}
      />
    </picture>
  );
}

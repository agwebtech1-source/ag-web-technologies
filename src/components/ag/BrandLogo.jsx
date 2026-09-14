export default function BrandLogo({ className = "h-12 w-auto", priority = false }) {
  return (
    <picture>
      <source type="image/webp" srcSet="/brand/logo-800.webp" />
      <img
        src="/brand/logo-800.png"
        alt="AG Web Technologies"
        width="160"
        height="82"
        className={`logo-core object-contain ${className}`}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
      />
    </picture>
  );
}

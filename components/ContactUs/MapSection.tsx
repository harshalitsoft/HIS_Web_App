export default function MapSection({ compact = false }: { compact?: boolean }) {
  const map = (
    <div
      className="mapouter w-100"
      style={{
        position: "relative",
        textAlign: "right",
        width: "100%",
        maxWidth: compact ? "100%" : "600px",
        height: compact ? "416px" : "400px",
      }}
    >
      <div
        className="gmap_canvas h-100 w-100"
        style={{
          overflow: "hidden",
          background: "none",
          width: "100%",
          height: "100%",
          borderRadius: "1rem",
        }}
      >
        <iframe
          title="Harshal IT Soft on google maps"
          src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d936.0527409942864!2d75.86028516733906!3d22.798017932821264!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1776347172615!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  );

  if (compact) {
    return <div className="google-map-container contact-inline-map animate-on-load w-100">{map}</div>;
  }

  return (
    <div className="container google-map-container animate-on-load">
      <div className="row">
        <div className="col align-items-center d-flex justify-content-center p-5">{map}</div>
      </div>
    </div>
  );
}

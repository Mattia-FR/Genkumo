import "./CloudIllustration.css";

function CloudIllustration() {
  return (
    <div className="cloud-illustration">
      <svg
        className="cloud-illustration__svg"
        viewBox="0 0 400 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Illustration décorative d'un nuage"
      >
        <title>Illustration décorative d'un nuage</title>
        <path
          className="cloud-illustration__cloud"
          d="M280 120c0-44.18-35.82-80-80-80-28.5 0-53.5 14.9-67.7 37.3C115.5 70.5 95.8 64 75 64 33.7 64 0 97.7 0 139c0 41.3 33.7 75 75 75h205c41.3 0 75-33.7 75-75 0-35.8-25.1-65.7-58.5-73.3"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <circle
          className="cloud-illustration__dot cloud-illustration__dot--accent"
          cx="120"
          cy="180"
          r="4"
        />
        <circle
          className="cloud-illustration__dot cloud-illustration__dot--blue"
          cx="200"
          cy="200"
          r="4"
        />
        <circle
          className="cloud-illustration__dot cloud-illustration__dot--accent"
          cx="280"
          cy="170"
          r="4"
        />
        <circle
          className="cloud-illustration__dot cloud-illustration__dot--blue"
          cx="160"
          cy="240"
          r="3"
        />
        <circle
          className="cloud-illustration__dot cloud-illustration__dot--accent"
          cx="240"
          cy="230"
          r="3"
        />
        <path
          className="cloud-illustration__circuit"
          d="M120 180h40v30M200 200v40M280 170h-30v50M160 240h50"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          className="cloud-illustration__circuit cloud-illustration__circuit--blue"
          d="M200 200h60M120 180l40-30M280 170l20-20"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}

export default CloudIllustration;

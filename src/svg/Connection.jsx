const ConnectionsLogo = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="160"
      height="80"
      viewBox="0 1 240 80"
      className="text-white flex"
    >
      {/* Dots forming a symmetrical "C" */}
      <circle cx="40" cy="20" r="4" fill="currentColor" />
      <circle cx="25" cy="35" r="4" fill="currentColor" />
      <circle cx="25" cy="55" r="4" fill="currentColor" />
      <circle cx="40" cy="70" r="4" fill="currentColor" />
      <circle cx="55" cy="70" r="4" fill="currentColor" />
      <circle cx="55" cy="20" r="4" fill="currentColor" />

      {/* Lines connecting the dots to form a "C" */}
      <line
        x1="55"
        y1="20"
        x2="40"
        y2="20"
        stroke="currentColor"
        strokeWidth="2"
      />
      <line
        x1="40"
        y1="20"
        x2="25"
        y2="35"
        stroke="currentColor"
        strokeWidth="2"
      />
      <line
        x1="25"
        y1="35"
        x2="25"
        y2="55"
        stroke="currentColor"
        strokeWidth="2"
      />
      <line
        x1="25"
        y1="55"
        x2="40"
        y2="70"
        stroke="currentColor"
        strokeWidth="2"
      />
      <line
        x1="40"
        y1="70"
        x2="55"
        y2="70"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
};

export default ConnectionsLogo;

export default function StaticHeroArt() {
  return (
    <div
      className="absolute inset-0 overflow-hidden bg-[#0a1511]"
      role="img"
      aria-label="A metallic solar ring lit in warm light"
    >
      <div className="absolute left-1/2 top-1/2 h-[72%] w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(216,242,110,0.2),transparent_68%)]" />
      <svg
        viewBox="0 0 400 400"
        fill="none"
        className="absolute left-1/2 top-1/2 h-[88%] w-[88%] -translate-x-1/2 -translate-y-1/2"
        aria-hidden="true"
      >
        <circle cx="200" cy="200" r="150" stroke="#d8d0c1" strokeWidth="1.5" opacity="0.9" />
        <circle cx="200" cy="200" r="132" stroke="#d8d0c1" strokeWidth="7" opacity="0.95" />
        <circle cx="200" cy="200" r="112" stroke="#174433" strokeWidth="26" />
        <circle cx="200" cy="200" r="72" stroke="#d8f26e" strokeWidth="3" />
        <circle cx="200" cy="200" r="22" fill="#d8f26e" />
        {Array.from({ length: 12 }).map((_, index) => {
          const angle = (index / 12) * Math.PI * 2;
          const x = 200 + Math.cos(angle) * 150;
          const y = 200 + Math.sin(angle) * 150;
          return (
            <rect
              key={index}
              x={x - 12}
              y={y - 5}
              width="24"
              height="10"
              rx="2"
              fill="#174433"
              transform={`rotate(${(index * 30) + 90} ${x} ${y})`}
            />
          );
        })}
      </svg>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,transparent_18%,rgba(5,13,10,0.72)_100%)]" />
    </div>
  );
}
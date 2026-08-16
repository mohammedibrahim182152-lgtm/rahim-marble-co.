export function VeinDivider({ light = false }: { light?: boolean }) {
  const stroke = light ? "#C29A5C" : "#A87C3F";
  return (
    <div className="container-max px-6 sm:px-10 lg:px-16" aria-hidden="true">
      <svg viewBox="0 0 1200 24" className="h-4 w-full" preserveAspectRatio="none">
        <path
          d="M0 12 C 150 2, 250 22, 400 12 S 650 2, 800 12 S 1050 22, 1200 12"
          stroke={stroke}
          strokeWidth="1"
          fill="none"
          opacity="0.6"
        />
      </svg>
    </div>
  );
}

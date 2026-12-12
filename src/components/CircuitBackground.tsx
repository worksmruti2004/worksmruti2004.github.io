/** Static PCB-style traces with one slow signal pulse. Decorative only. */
export function CircuitBackground() {
  const traces = [
    'M0 120 H180 L220 160 H420 L460 120 H700',
    'M0 300 H120 L160 260 H360 L400 300 H560 L600 340 H900',
    'M200 0 V90 L240 130 V260',
    'M900 80 H760 L720 120 H620 L580 80 H480',
    'M700 420 V330 L660 290 H560',
    'M0 460 H240 L280 420 H520',
  ];
  const pads: [number, number][] = [[180, 120], [420, 160], [120, 300], [360, 260], [560, 300], [240, 130], [760, 80], [620, 120], [240, 460], [520, 420]];
  return (
    <svg className="pointer-events-none absolute inset-0 h-full w-full text-accent" viewBox="0 0 900 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.14">
        {traces.map((d) => <path key={d} d={d} />)}
      </g>
      <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.7">
        <path className="trace-pulse" d={traces[1]} />
        <path className="trace-pulse" style={{ animationDelay: '-3s' }} d={traces[3]} />
      </g>
      <g fill="rgb(var(--bg))" stroke="currentColor" strokeWidth="1.2" opacity="0.3">
        {pads.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="4" />)}
      </g>
    </svg>
  );
}

export default function Background() {
  return (
    <div className="bg-stage" aria-hidden="true">
      <div className="bg-aurora bg-aurora-a" />
      <div className="bg-aurora bg-aurora-b" />
      <div className="bg-aurora bg-aurora-c" />
      <svg className="bg-constellation" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        <g stroke="rgba(150,180,255,0.14)" strokeWidth="1" fill="none">
          <path d="M120 180 L340 90 L520 240 L760 120 L980 260 L1240 140" />
          <path d="M200 620 L430 540 L640 700 L900 560 L1150 680 L1360 540" />
          <path d="M520 240 L640 700 M980 260 L900 560" />
        </g>
        <g fill="rgba(188,211,255,0.5)">
          {[
            [120, 180], [340, 90], [520, 240], [760, 120], [980, 260], [1240, 140],
            [200, 620], [430, 540], [640, 700], [900, 560], [1150, 680], [1360, 540],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 2.4 : 1.4} className="bg-star" style={{ animationDelay: `${i * 0.6}s` }} />
          ))}
        </g>
      </svg>
      <div className="bg-grain" />
    </div>
  )
}
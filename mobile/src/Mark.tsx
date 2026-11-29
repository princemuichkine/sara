import Svg, { Circle } from "react-native-svg";

/** A gold ring, the same mark as the site, drawn as one band. */
export function SaraMark({ size = 36 }: { size?: number }) {
  const stroke = Math.max(2, size * 0.075);
  const radius = (size - stroke) / 2 - size * 0.12;
  return (
    <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <Circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        stroke="#E2A23A"
        strokeWidth={stroke}
        fill="none"
      />
    </Svg>
  );
}

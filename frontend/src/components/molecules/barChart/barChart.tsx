import React, { useRef, useEffect, useState } from "react";
import { Group } from "@visx/group";
import { Bar } from "@visx/shape";
import { scaleBand, scaleLinear } from "@visx/scale";
import { AxisBottom, AxisLeft } from "@visx/axis";
import styles from "./barChart.module.scss";

export interface BarChartDataPoint {
  x: string | number;
  y: number;
}

interface BarChartProps {
  data: BarChartDataPoint[];
  width?: number;
  height?: number;
  title?: string;
  subtitle?: string;
  color?: string;
  xAxisLabel?: string;
  yAxisLabel?: string;
  yAxisFormat?: (value: number) => string;
  xAxisFormat?: (value: string | number) => string;
}

export const BarChart = ({
  data,
  width = 400,
  height = 300,
  title,
  subtitle,
  color = "#4a9eff",
  yAxisFormat,
  xAxisFormat,
}: BarChartProps) => {
  const { BarChart, BarChart__Title, BarChart__Subtitle, BarChart__Container } = styles;
  const containerRef = useRef<HTMLDivElement>(null);
  const [chartWidth, setChartWidth] = useState(width);

  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        const containerWidth = containerRef.current.offsetWidth;
        setChartWidth(Math.min(width, containerWidth || width));
      }
    };

    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, [width]);

  const margin = { top: 20, right: 20, bottom: 40, left: 50 };
  const xMax = chartWidth - margin.left - margin.right;
  const yMax = height - margin.top - margin.bottom;

  const xScale = scaleBand<string | number>({
    range: [0, xMax],
    domain: data.map((d) => d.x),
    padding: 0.3,
  });

  const yScale = scaleLinear<number>({
    range: [yMax, 0],
    domain: [0, Math.max(...data.map((d) => d.y)) * 1.1],
  });

  const defaultYFormat = (value: number) => {
    if (value >= 1000) {
      return `${(value / 1000).toFixed(1)}k`;
    }
    return value.toString();
  };

  const defaultXFormat = (value: string | number) => String(value);

  return (
    <div className={BarChart}>
      {title && <h3 className={BarChart__Title}>{title}</h3>}
      {subtitle && <p className={BarChart__Subtitle}>{subtitle}</p>}
      <div className={BarChart__Container} ref={containerRef}>
        <svg width={chartWidth} height={height}>
          <Group left={margin.left} top={margin.top}>
            {data.map((d, i) => {
              const barWidth = xScale.bandwidth();
              const barHeight = yMax - yScale(d.y);
              const barX = xScale(d.x);
              const barY = yMax - barHeight;

              return (
                <Bar
                  key={`bar-${i}`}
                  x={barX}
                  y={barY}
                  width={barWidth}
                  height={barHeight}
                  fill={color}
                  rx={4}
                />
              );
            })}
            <AxisLeft
              scale={yScale}
              tickFormat={yAxisFormat || defaultYFormat}
              stroke="#a0a0a0"
              tickStroke="#a0a0a0"
              tickLabelProps={{
                fill: "#a0a0a0",
                fontSize: 12,
                textAnchor: "end",
                dy: "0.33em",
              }}
            />
            <AxisBottom
              top={yMax}
              scale={xScale}
              stroke="#a0a0a0"
              tickStroke="#a0a0a0"
              tickFormat={xAxisFormat || defaultXFormat}
              tickLabelProps={{
                fill: "#a0a0a0",
                fontSize: 12,
                textAnchor: "middle",
              }}
            />
          </Group>
        </svg>
      </div>
    </div>
  );
};

export default BarChart;

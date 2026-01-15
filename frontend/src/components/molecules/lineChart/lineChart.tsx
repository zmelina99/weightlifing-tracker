import React, { useRef, useEffect, useState } from "react";
import { Group } from "@visx/group";
import { LinePath } from "@visx/shape";
import { scaleTime, scaleLinear } from "@visx/scale";
import { AxisBottom, AxisLeft } from "@visx/axis";
import { curveMonotoneX } from "@visx/curve";
import styles from "./lineChart.module.scss";

export interface LineChartDataPoint {
  date: Date;
  value: number;
}

export interface LineChartSeries {
  name: string;
  color: string;
  data: LineChartDataPoint[];
}

interface LineChartProps {
  data: LineChartSeries[];
  width?: number;
  height?: number;
  title?: string;
  subtitle?: string;
  showLegend?: boolean;
  yAxisFormat?: (value: number) => string;
  xAxisFormat?: (value: Date) => string;
}

export const LineChart = ({
  data,
  width = 400,
  height = 300,
  title,
  subtitle,
  showLegend = true,
  yAxisFormat,
  xAxisFormat,
}: LineChartProps) => {
  const { LineChart, LineChart__Title, LineChart__Subtitle, LineChart__Legend, LineChart__Legend__Item, LineChart__Container } = styles;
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

  const allDates = data.flatMap((d) => d.data.map((p) => p.date));
  const minDate = new Date(Math.min(...allDates.map((d) => d.getTime())));
  const maxDate = new Date(Math.max(...allDates.map((d) => d.getTime())));

  const xScale = scaleTime<number>({
    range: [0, xMax],
    domain: [minDate, maxDate],
  });

  const allValues = data.flatMap((d) => d.data.map((p) => p.value));
  const yScale = scaleLinear<number>({
    range: [yMax, 0],
    domain: [0, Math.max(...allValues) * 1.1],
  });

  const defaultXFormat = (value: Date) => {
    return value.toLocaleDateString("en-US", { month: "short" });
  };

  const defaultYFormat = (value: number) => value.toString();

  return (
    <div className={LineChart}>
      {title && <h3 className={LineChart__Title}>{title}</h3>}
      {subtitle && <p className={LineChart__Subtitle}>{subtitle}</p>}
      <div className={LineChart__Container} ref={containerRef}>
        <svg width={chartWidth} height={height}>
          <Group left={margin.left} top={margin.top}>
            {data.map((series) => (
              <LinePath
                key={series.name}
                data={series.data}
                x={(d) => xScale(d.date)}
                y={(d) => yScale(d.value)}
                stroke={series.color}
                strokeWidth={2}
                curve={curveMonotoneX}
              />
            ))}
            {data.map((series) =>
              series.data.map((point, i) => (
                <circle
                  key={`${series.name}-${i}`}
                  cx={xScale(point.date)}
                  cy={yScale(point.value)}
                  r={4}
                  fill={series.color}
                />
              ))
            )}
            <AxisLeft
              scale={yScale}
              tickFormat={yAxisFormat || defaultYFormat}
              stroke="#9ca3af"
              tickStroke="#9ca3af"
              tickLabelProps={{
                fill: "#6b7280",
                fontSize: 12,
                textAnchor: "end",
                dy: "0.33em",
              }}
            />
            <AxisBottom
              top={yMax}
              scale={xScale}
              stroke="#9ca3af"
              tickStroke="#9ca3af"
              tickFormat={xAxisFormat || defaultXFormat}
              tickLabelProps={{
                fill: "#6b7280",
                fontSize: 12,
                textAnchor: "middle",
              }}
            />
          </Group>
        </svg>
      </div>
      {showLegend && (
        <div className={LineChart__Legend}>
          {data.map((series) => (
            <div key={series.name} className={LineChart__Legend__Item}>
              <div
                style={{
                  width: "12px",
                  height: "12px",
                  borderRadius: "50%",
                  backgroundColor: series.color,
                  marginRight: "0.5rem",
                }}
              />
              <span>{series.name}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default LineChart;

import React, { useEffect, useRef } from 'react';
import $ from 'jquery';
import 'orgchart/src/css/jquery.orgchart.css';
import { OrgChartContainer } from './styles';
import { createRoot, Root } from 'react-dom/client';
import { IOrgChartOptions, IVOrgChart } from './types';

require('orgchart/src/js/jquery.orgchart.js');

export const VOrgChart = ({
  idContainer,
  customTemplate: Custom,
  nodeTemplate,
  lineWidth,
  lineColor,
  onRender,
  initCompleted,
  ...options
}: IVOrgChart) => {
  const containerRef = useRef<any>(null);
  const rootsRef = useRef<Map<Element, Root>>(new Map());

  useEffect(() => {
    const chart = ($(containerRef.current) as any).orgchart({
      nodeTemplate: Custom
        ? (data: any) => {
            const div = document.createElement('div');
            const root = createRoot(div);
            root.render(<Custom {...{ data }} />);
            rootsRef.current.set(div, root);
            return div;
          }
        : nodeTemplate,
      initCompleted: ($chart: any) => {
        initCompleted && initCompleted($chart);
        onRender && onRender(chart);
      },
      ...options
    } as IOrgChartOptions);
    return () => {
      rootsRef.current.forEach((root) => {
        root.unmount();
      });
      rootsRef.current.clear();
      $(containerRef.current).empty();
    };
  }, []);

  return (
    <OrgChartContainer
      id={idContainer || 'vx-org-chart-container'}
      ref={containerRef}
      {...{ lineWidth, lineColor }}
    />
  );
};

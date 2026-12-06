import React, { useState, useEffect, useRef } from 'react';
import { Icon } from '@blueprintjs/core';

import { SliderWrapper } from './style';
import SlideButton from './components/SlideButton';
import UseSliding from './components/UseSliding';
import UseSizeElement from './components/UseSizeElement';
import SliderContext from './context';

const Slider = ({ padding, children, isResponsive }: any) => {
  const [resolution, setState] = useState<{ width: number; height: number }>();
  const wrapperRef = useRef<HTMLDivElement>(null);

  const { width, elementRef } = UseSizeElement(resolution);

  const {
    handlePrev,
    handleNext,
    slideProps,
    containerRef,
    hasNext,
    hasPrev
  }: any = UseSliding(width, React.Children.count(children));

  const contextValue: any = {
    elementRef
  };

  useEffect(() => {
    const element = wrapperRef.current;
    if (!element || !element.parentElement) return;

    const observer = new window.ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        setState((prev) => {
          if (prev && prev.width === width) {
            return prev;
          }
          return { width, height };
        });
      }
    });

    observer.observe(element.parentElement);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <SliderContext.Provider value={contextValue}>
      <SliderWrapper ref={wrapperRef} padding={padding}>
          <div className="slider">
            <div
              ref={containerRef}
              className="slider__container"
              {...slideProps}
            >
              {children}
            </div>
          </div>
          {hasPrev && isResponsive && (
            <SlideButton
              onClick={handlePrev}
              icon={<Icon icon="chevron-left" />}
              typeS="prev"
            />
          )}
          {hasNext && isResponsive && (
            <SlideButton
              onClick={handleNext}
              icon={<Icon icon="chevron-right" />}
              typeS="next"
            />
          )}
        </SliderWrapper>
    </SliderContext.Provider>
  );
};

export default Slider;

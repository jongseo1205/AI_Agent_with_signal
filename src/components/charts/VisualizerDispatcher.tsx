import React from 'react';
import { MarketEvent } from '../../types';
import { BarChartVisualizer } from './BarChartVisualizer';
import { InsiderTableVisualizer } from './InsiderTableVisualizer';
import { OptionPayoffVisualizer } from './OptionPayoffVisualizer';
import { ShortLineVisualizer } from './ShortLineVisualizer';
import { PriceRangeVisualizer } from './PriceRangeVisualizer';
import { TargetDotVisualizer } from './TargetDotVisualizer';
import { EarningsBarVisualizer } from './EarningsBarVisualizer';
import { BuybackBarVisualizer } from './BuybackBarVisualizer';

interface VisualizerDispatcherProps {
  event: MarketEvent;
}

export const VisualizerDispatcher: React.FC<VisualizerDispatcherProps> = ({ event }) => {
  const { visualizationType, visualizationData } = event;

  switch (visualizationType) {
    case 'net_buy_bar':
      return <BarChartVisualizer data={visualizationData} />;
    case 'insider_table':
      return <InsiderTableVisualizer data={visualizationData} />;
    case 'option_payoff':
      return <OptionPayoffVisualizer data={visualizationData} />;
    case 'short_line':
      return <ShortLineVisualizer data={visualizationData} />;
    case 'price_range':
      return <PriceRangeVisualizer data={visualizationData} />;
    case 'target_dot':
      return <TargetDotVisualizer data={visualizationData} />;
    case 'earnings_bar':
      return <EarningsBarVisualizer data={visualizationData} />;
    case 'buyback_bar':
      return <BuybackBarVisualizer data={visualizationData} />;
    default:
      return null;
  }
};

import React from 'react';
import { 
  ArrowUpDown, 
  GitMerge, 
  Route, 
  Layers, 
  Network, 
  ListOrdered, 
  Share2, 
  Trees, 
  Briefcase, 
  Grid, 
  Compass, 
  Cpu 
} from 'lucide-react';

interface AlgorithmIconProps {
  name: string;
  className?: string;
}

export const AlgorithmIcon: React.FC<AlgorithmIconProps> = ({ name, className = 'w-5 h-5' }) => {
  switch (name) {
    case 'ArrowUpDown':
      return <ArrowUpDown className={className} />;
    case 'GitMerge':
      return <GitMerge className={className} />;
    case 'Route':
      return <Route className={className} />;
    case 'Layers':
      return <Layers className={className} />;
    case 'Network':
      return <Network className={className} />;
    case 'ListOrdered':
      return <ListOrdered className={className} />;
    case 'Share2':
      return <Share2 className={className} />;
    case 'Trees':
      return <Trees className={className} />;
    case 'Briefcase':
      return <Briefcase className={className} />;
    case 'Grid':
      return <Grid className={className} />;
    case 'Compass':
      return <Compass className={className} />;
    default:
      return <Cpu className={className} />;
  }
};

export interface CardProps {
  displayLogo?: boolean;
  logo?: string;
  title: string;
  description?: string;
  primaryAction?: {
    label: string;
    onClick: () => void;
    color?: string;
  };
  secondaryAction?: {
    label: string;
    onClick: () => void;
    color?: string;
  };
}

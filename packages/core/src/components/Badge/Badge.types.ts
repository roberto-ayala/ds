export type BadgeVariant =
  | 'primary'
  | 'secondary'
  | 'success'
  | 'danger'
  | 'warning'
  | 'info'
  | 'outline'
  | 'ghost'
  | 'gradient';

export type BadgeSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export type BadgeShape = 'rounded' | 'square' | 'pill';

export interface BadgeProps {
  variant?: BadgeVariant;
  size?: BadgeSize;
  shape?: BadgeShape;
  dot?: boolean;
  removable?: boolean;
  outlined?: boolean;
}

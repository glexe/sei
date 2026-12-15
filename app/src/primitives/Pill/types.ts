import type { ComponentChildren } from 'preact';

export interface Props {
  // Stays readable over app tiles.
  solid?: boolean;
  children: ComponentChildren;
}

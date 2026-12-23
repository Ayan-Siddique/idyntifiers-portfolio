import type { ReactElement } from "react";

export interface FoldSendProps {
  onSend?: () => void | Promise<unknown>;
  onSuccess?: () => void;
  onError?: (error: unknown) => void;
  label?: string;
  pendingLabel?: string;
  successLabel?: string;
  retryLabel?: string;
  background?: string;
  color?: string;
  successColor?: string;
  errorColor?: string;
  width?: number;
  height?: number;
  radius?: number;
  foldDuration?: number;
  flightDuration?: number;
  resetDelay?: number;
  disabled?: boolean;
  className?: string;
}

export declare function FoldSend(props: FoldSendProps): ReactElement;

export default FoldSend;

import type { ReactElement } from "react";

export interface TitleProps {
  eyebrow?: string;
  heading: string;
  subHeading?: string;
  description?: string;
  linkText?: string;
  linkHref?: string;
  className?: string;
}

export declare function Title(props: TitleProps): ReactElement;

export default Title;

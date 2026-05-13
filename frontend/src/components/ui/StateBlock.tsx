import { dashboardTheme } from "../../styles/theme";

export interface StateBlockProps {
  readonly message: string;
  readonly kind?: "loading" | "empty";
}

export function StateBlock({ message, kind = "empty" }: StateBlockProps) {
  const className =
    kind === "loading"
      ? dashboardTheme.states.loading
      : dashboardTheme.states.empty;

  return <div className={className}>{message}</div>;
}

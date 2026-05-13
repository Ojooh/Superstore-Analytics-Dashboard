export class DashboardTheme {
  public readonly app = {
    shell: "min-h-screen bg-slate-100 text-slate-900",
    page: "mx-auto flex w-full max-w-7xl flex-col gap-5 px-4 py-5 sm:px-6 lg:px-8",
    grid: "grid gap-5",
    twoColumn: "grid gap-5 lg:grid-cols-[minmax(0,1.55fr)_minmax(340px,0.95fr)]",
    balancedTwoColumn: "grid gap-5 lg:grid-cols-2",
  } as const;

  public readonly header = {
    wrapper: "flex flex-col gap-3 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between",
    titleGroup: "min-w-0",
    title: "text-2xl font-semibold tracking-normal text-slate-950 sm:text-3xl",
    subtitle: "mt-1 max-w-3xl text-sm leading-6 text-slate-600",
    badge: "inline-flex items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm",
  } as const;

  public readonly panel = {
    base: "rounded-lg border border-slate-200 bg-white shadow-sm",
    header: "flex min-h-14 items-center justify-between gap-3 border-b border-slate-100 px-4 py-3",
    title: "text-sm font-semibold text-slate-950",
    body: "p-4",
    mutedText: "text-sm text-slate-500",
  } as const;

  public readonly filters = {
    wrapper: "rounded-lg border border-slate-200 bg-white p-4 shadow-sm",
    row: "grid gap-3 lg:grid-cols-3 md:grid-cols-2 grid-cols-1",
    dateRangeGrid: "grid gap-3 sm:grid-cols-2",
    actions: "mt-5 flex items-center gap-2 md:mt-6",
    field: "flex flex-col gap-1.5",
    label: "text-xs font-medium uppercase text-slate-500",
    input: "h-10 rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200",
    select: "h-10 rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200",
    segmented: "inline-grid h-10 grid-cols-3 rounded-md border border-slate-300 bg-slate-50 p-1",
    segment: "rounded px-3 text-sm font-medium text-slate-600 transition hover:text-slate-950",
    segmentActive: "bg-white text-slate-950 shadow-sm",
    button: "inline-flex h-10 items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50",
    applyButton: "inline-flex h-10 items-center justify-center gap-2 rounded-md bg-slate-950 px-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400",
    clearButton: "inline-flex h-10 items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60",
  } as const;

  public readonly kpi = {
    grid: "grid gap-4 sm:grid-cols-2 xl:grid-cols-5",
    card: "rounded-lg border border-slate-200 bg-white p-4 shadow-sm",
    label: "text-xs font-medium uppercase text-slate-500",
    value: "mt-2 text-2xl font-semibold tracking-normal text-slate-950",
    helper: "mt-2 text-xs text-slate-500",
    positive: "text-emerald-700",
    negative: "text-rose-700",
    neutral: "text-slate-950",
  } as const;

  public readonly table = {
    wrapper: "overflow-y-hidden overflow-y-auto rounded-lg border border-slate-200",
    table: "w-full border-collapse text-left text-sm",
    head: "bg-slate-50 text-xs uppercase text-slate-500",
    headCell: "px-3 py-2 font-semibold",
    row: "border-t border-slate-100",
    cell: "px-3 py-3 align-middle text-slate-700",
    primaryCell: "px-3 py-3 align-middle font-medium text-slate-950",
    positiveValue: "text-emerald-700",
    negativeValue: "text-rose-700",
  } as const;

  public readonly chart = {
    wrapper: "h-80 w-full",
    compactWrapper: "h-72 w-full",
    tooltip: "rounded-md border border-slate-200 bg-white px-3 py-2 text-sm shadow-lg",
    tooltipLabel: "mb-1 font-medium text-slate-950",
    tooltipRow: "flex items-center gap-2 text-slate-600",
    tooltipSwatch: "h-2 w-2 rounded-full",
    tooltipValue: "ml-2 text-slate-900",
  } as const;

  public readonly insights = {
    list: "space-y-3",
    item: "flex gap-3 rounded-md border border-slate-100 bg-slate-50 px-3 py-3 text-sm leading-6 text-slate-700",
    marker: "mt-2 h-2 w-2 shrink-0 rounded-full bg-slate-900",
  } as const;

  public readonly states = {
    loading: "flex min-h-48 items-center justify-center text-sm text-slate-500",
    empty: "flex min-h-48 items-center justify-center text-sm text-slate-500",
    error: "rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800",
    errorTitle: "flex items-center gap-2 font-semibold",
    retryButton: "mt-2 text-sm font-semibold underline",
  } as const;
}

export const dashboardTheme = new DashboardTheme();

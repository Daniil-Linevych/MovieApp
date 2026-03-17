export interface LinkObject {
  url: string | null;
  label: string;
  active: boolean;
  page: number | null
}

export interface MetaObject {
    current_page: number,
    from: number,
    last_page: number,
    links: LinkObject[],
    path: string,
    per_page: number,
    to: number,
    total: number
}

export interface DataProps<T> {
    data: T[];
    links: Record<string, string>;
    meta: MetaObject
}

export interface PageData<T> {
    data: T
}


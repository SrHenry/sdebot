export const slice =
    (start?: number, end?: number) =>
    <T>(list: T[]) =>
        list.slice(start, end);

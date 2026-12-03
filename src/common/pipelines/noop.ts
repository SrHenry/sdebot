export const noop =
    () =>
    <T = unknown>(value: T): T =>
        value;

export default noop;

function normalize(
  obj: unknown,
  seen = new WeakMap<WeakKey, string>(),
  path = '$',
): unknown {
  if (obj === null) return null;

  if (
    typeof obj === 'undefined' ||
    typeof obj === 'number' ||
    typeof obj === 'boolean' ||
    typeof obj === 'string' ||
    typeof obj === 'bigint'
  )
    return obj;

  if (typeof obj === 'function') {
    const fnStr = obj.toString();
    const hash = fnv1aHash(fnStr);
    return `[Function ${obj.name || 'anonymous'} | hash:${hash}]`;
  }

  if (typeof obj === 'symbol') {
    return `[Symbol ${String(obj.description) || 'anonymous'}]`;
  }
  if (seen.has(obj)) {
    // biome-ignore  lint/style/noNonNullAssertion: the key was already checked to be inside the map
    const circularPath = seen.get(obj)!;
    return `[Circular ${circularPath}]`;
  }
  seen.set(obj, path);

  if (obj instanceof Date) {
    return `[Date ${obj.toISOString()}]`;
  }

  if (obj instanceof RegExp) {
    return `[RegExp ${obj.toString()}]`;
  }

  if (typeof Buffer !== 'undefined' && Buffer.isBuffer(obj)) {
    return `[Buffer len:${obj.length} base64:${obj
      .toString('base64')
      .slice(0, 32)}…]`;
  }

  if (ArrayBuffer.isView(obj)) {
    const name = obj.constructor?.name || 'ArrayBufferView';

    if ('length' in obj && typeof obj.length === 'number') {
      return `[TypedArray ${name} len:${obj.length} byteLength:${
        obj.byteLength
      }]`;
    }

    return `[ArrayBufferView ${name} byteLength:${obj.byteLength} byteOffset:${obj.byteOffset}]`;
  }

  if (obj instanceof ArrayBuffer) {
    return `[ArrayBuffer byteLength:${obj.byteLength}]`;
  }

  if (obj instanceof Map) {
    const mapObj: Record<string, unknown> = {};
    for (const [k, v] of obj.entries()) {
      const keyStr = String(k);
      mapObj[`[MapKey:${keyStr}]`] = normalize(
        v,
        seen,
        `${path}[MapKey:${keyStr}]`,
      );
    }
    return mapObj;
  }

  if (obj instanceof Set) {
    const arr = Array.from(obj).map((v, i) =>
      normalize(v, seen, `${path}[${i}]`),
    );
    return arr;
  }

  if (obj.constructor && obj.constructor !== Object && !Array.isArray(obj)) {
    return `[Instance ${obj.constructor.name}]`;
  }

  if (Array.isArray(obj)) {
    return obj.map((item, i) => normalize(item, seen, `${path}[${i}]`));
  }

  const result: Record<string, unknown> = {};
  const keys = Reflect.ownKeys(obj).map(String).sort();

  for (const key of keys) {
    try {
      const value = (obj as Record<string, unknown>)[key];
      result[key] = normalize(value, seen, `${path}.${key}`);
    } catch (err) {
      result[key] = `[Unreachable: ${(err as Error).message}]`;
    }
  }

  return result;
}

function fnv1aHash(str: string): string {
  let hash = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = (hash * 0x01000193) >>> 0;
  }
  return ('0000000' + hash.toString(16)).slice(-8);
}

expect.extend({
  toMatchStructure(received, expected) {
    const clean = (o: unknown) => normalize(o);
    const pass = this.equals(clean(received), clean(expected));

    return {
      pass,
      message: () =>
        `Expected structures to match:\n\n` +
        `Expected:\n${this.utils.printExpected(clean(expected))}\n\n` +
        `Received:\n${this.utils.printReceived(clean(received))}`,
    };
  },
});

declare global {
  namespace jest {
    interface Matchers<R> {
      toMatchStructure(expected: unknown): R;
    }
  }
}

export {};

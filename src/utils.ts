import * as _ from 'lodash';
import { Request } from './base';
import { ContextRunningOptions, ResultWithContext, ValidationChainLike } from './chain';

export const bindAll = <T>(object: T): { [K in keyof T]: T[K] } => {
  const protoKeys = Object.getOwnPropertyNames(Object.getPrototypeOf(object)) as (keyof T)[];
  protoKeys.forEach(key => {
    const maybeFn = object[key];
    if (typeof maybeFn === 'function' && key !== 'constructor') {
      object[key] = maybeFn.bind(object);
    }
  });

  return object;
};

export function toString(value: any): string {
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? '' : value.toISOString();
  } else if (Array.isArray(value)) {
    // `Array.prototype.toString` throws if any of the items doesn't have a usable `toString`.
    return value
      .map(item => (Array.isArray(item) || _.isPlainObject(item) ? toString(item) : item))
      .join(',');
  } else if (value && typeof value === 'object') {
    // `toString` might be missing (e.g. `Object.create(null)`), or be overwritten by user input.
    return typeof value.toString === 'function'
      ? value.toString()
      : Object.prototype.toString.call(value);
  } else if (value == null || (isNaN(value) && !value.length)) {
    return '';
  }

  return String(value);
}

/**
 * Runs all validation chains, and returns their results.
 *
 * If one of them has a request-level bail set, the previous chains will be awaited on so that
 * results are not skewed, which can be slow.
 * If this same chain also contains errors, no further chains are run.
 */
export async function runAllChains(
  req: Request,
  chains: readonly ValidationChainLike[],
  runOpts?: ContextRunningOptions,
): Promise<ResultWithContext[]> {
  const promises: Promise<ResultWithContext>[] = [];
  for (const chain of chains) {
    const bails = chain.builder.build().bail;
    if (bails) {
      await Promise.all(promises);
    }

    const resultPromise = chain.run(req, runOpts);
    promises.push(resultPromise);
    if (bails) {
      const result = await resultPromise;
      if (!result.isEmpty()) {
        break;
      }
    }
  }
  return Promise.all(promises);
}

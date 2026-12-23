import { beforeEach, describe, expect, test } from 'vitest';
import { Parser } from '../dist/src/platform/node.js';

// Generated classes stay registered, so each test needs its own renderer names.
describe('Parser generator', () => {
  let failures: string[];

  beforeEach(() => {
    failures = [];
    Parser.setParserErrorHandler((error) => {
      if (error.error_type === 'parse' || error.error_type === 'typecheck')
        failures.push(`${error.error_type}: ${error.classname}`);
    });
  });

  test('generates top-level renderers', () => {
    const node = Parser.parseItem({ genTopRenderer: { child: { genTopChildRenderer: { id: 'a' } } } }) as any;
    expect(failures).toEqual([]);
    expect(node.child).toMatchObject({ type: 'GenTopChild', id: 'a' });
  });

  test('generates renderers nested in an object', () => {
    const node = Parser.parseItem({ genObjectViewModel: { value: { shelf: { genObjectChildViewModel: { id: 'a' } } } } }) as any;
    expect(failures).toEqual([]);
    expect(node.value.shelf).toMatchObject({ type: 'GenObjectChildView', id: 'a' });
  });

  test('generates differing renderers nested in an array of objects', () => {
    const node = Parser.parseItem({ genArrayViewModel: { variants: [
      { value: { shelf: { genArrayAViewModel: { id: 'a' } } }, list: [ { genArrayCRenderer: {} } ] },
      { value: { shelf: { genArrayBViewModel: { id: 'b' } } }, list: [ { genArrayDRenderer: {} }, { genArrayERenderer: {} } ] }
    ] } }) as any;
    expect(failures).toEqual([]);
    expect(node.variants[0].value.shelf).toMatchObject({ type: 'GenArrayAView', id: 'a' });
    expect(node.variants[1].value.shelf).toMatchObject({ type: 'GenArrayBView', id: 'b' });
    expect(node.variants[1].list.map((item: any) => item.type)).toEqual([ 'GenArrayD', 'GenArrayE' ]);
  });
});

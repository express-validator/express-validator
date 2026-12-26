import { checkSchema, validationResult } from './index';

describe('checkSchema request integration', () => {
  const schema = checkSchema({
    page: {
      trim: true,
      default: { options: '1' },
      isInt: { options: { min: 1 }, errorMessage: 'Invalid page' },
    },
  });

  it.each([
    {
      name: 'defaults an empty query field without creating a body field',
      input: { body: {}, query: { page: '  ' } },
      expected: { body: {}, query: { page: '1' } },
      errors: [],
    },
    {
      name: 'sanitizes both locations and reports only the invalid query value',
      input: { body: { page: ' 2 ' }, query: { page: ' 0 ' } },
      expected: { body: { page: '2' }, query: { page: '0' } },
      errors: [{ type: 'field', location: 'query', path: 'page', value: '0', msg: 'Invalid page' }],
    },
  ])('$name', async ({ input, expected, errors }) => {
    await schema.run(input);

    expect({ body: input.body, query: input.query }).toEqual(expected);
    expect(validationResult(input).array()).toEqual(errors);
  });
});

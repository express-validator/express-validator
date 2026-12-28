---
title: The Validation Chain
---

The validation chain is one of the main concepts in express-validator, therefore it's useful to learn
about it, so that you can use it effectively.

But don't worry: if you've read through the [Getting Started guide](./getting-started.md), you have
already used validation chains without even noticing!

## What are validation chains? {#what}

**Validation chains** are created by [functions such as `body()`, `param()`, `query()`, and so on](../api/check.md).

They have this name because they wrap the value of a field with validations (or sanitizations),
and each of its methods returns itself.<br/>
This pattern is usually called [**method chaining**](https://en.wikipedia.org/wiki/Method_chaining),
hence why the name _validation chain_.

Validation chains not only [have a number of useful methods for defining validations and sanitizations](../api/validation-chain.md),
but they are also _middleware functions_, meaning that they can be passed to any express.js route handler.

This is an example of how validation chains are usually used, and how you can read one:

```ts
app.post(
  '/newsletter',
  // For the `email` field in `req.body`...
  body('email')
    // ...mark the field as optional
    .optional()
    // ...and when it's present, trim its value, then validate it as an email address
    .trim()
    .isEmail(),
  maybeSubscribeToNewsletter,
);
```

## Features

A validation chain has three kinds of methods: validators, sanitizers and modifiers.

**Validators** determine if the value of a request field is valid.
This means checking if the field is in the format that you expect it to be.
For example, if you're building a sign up form, your requirements could be that the username must
be an e-mail address, and that passwords must be at least 8 characters long.

If the value is invalid, an error is recorded for that field using some error message.
This validation error can then be retrieved at a later point in the route handler and returned to the user.

**Sanitizers** transform the field value.
They are useful to remove noise from the value, to cast the value to the right JavaScript type,
and perhaps even to provide some basic line of defense against threats.

Sanitizers persist the updated field value back into the request,
so that it's usable by other express-validator functions, your own route handler code, and even other middlewares.

**Modifiers** define how validation chains behave when they are run.
This might include adding conditions on when they should run, or even which error message a validator should have.

:::tip

You can check out the list of methods by visiting the [`ValidationChain` API](../api/validation-chain.md).

:::

### Standard validators/sanitizers

Most of the functionality exposed by the validation chain actually comes from
[validator.js](https://github.com/validatorjs/validator.js), which is a JavaScript library specialized
in string validation.

This includes _all_ of validator.js validators and sanitizers:

**Standard validators**

[contains()](../api/validation-chain.md#contains), [equals()](../api/validation-chain.md#equals), [isAbaRouting()](../api/validation-chain.md#isabarouting), [isAfter()](../api/validation-chain.md#isafter), [isAlpha()](../api/validation-chain.md#isalpha), [isAlphanumeric()](../api/validation-chain.md#isalphanumeric), [isAscii()](../api/validation-chain.md#isascii), [isBase32()](../api/validation-chain.md#isbase32), [isBase58()](../api/validation-chain.md#isbase58), [isBase64()](../api/validation-chain.md#isbase64), [isBefore()](../api/validation-chain.md#isbefore), [isBIC()](../api/validation-chain.md#isbic), [isBoolean()](../api/validation-chain.md#isboolean), [isBtcAddress()](../api/validation-chain.md#isbtcaddress), [isByteLength()](../api/validation-chain.md#isbytelength), [isCreditCard()](../api/validation-chain.md#iscreditcard), [isCurrency()](../api/validation-chain.md#iscurrency), [isDataURI()](../api/validation-chain.md#isdatauri), [isDate()](../api/validation-chain.md#isdate), [isDecimal()](../api/validation-chain.md#isdecimal), [isDivisibleBy()](../api/validation-chain.md#isdivisibleby), [isEAN()](../api/validation-chain.md#isean), [isEmail()](../api/validation-chain.md#isemail), [isEmpty()](../api/validation-chain.md#isempty), [isEthereumAddress()](../api/validation-chain.md#isethereumaddress), [isFQDN()](../api/validation-chain.md#isfqdn), [isFloat()](../api/validation-chain.md#isfloat), [isFreightContainerID()](../api/validation-chain.md#isfreightcontainerid), [isFullWidth()](../api/validation-chain.md#isfullwidth), [isHalfWidth()](../api/validation-chain.md#ishalfwidth), [isHash()](../api/validation-chain.md#ishash), [isHexColor()](../api/validation-chain.md#ishexcolor), [isHexadecimal()](../api/validation-chain.md#ishexadecimal), [isHSL()](../api/validation-chain.md#ishsl), [isIBAN()](../api/validation-chain.md#isiban), [isIdentityCard()](../api/validation-chain.md#isidentitycard), [isIMEI()](../api/validation-chain.md#isimei), [isIP()](../api/validation-chain.md#isip), [isIPRange()](../api/validation-chain.md#isiprange), [isISBN()](../api/validation-chain.md#isisbn), [isISSN()](../api/validation-chain.md#isissn), [isISIN()](../api/validation-chain.md#isisin), [isISO6346()](../api/validation-chain.md#isiso6346), [isISO6391()](../api/validation-chain.md#isiso6391), [isISO8601()](../api/validation-chain.md#isiso8601), [isISO31661Numeric()](../api/validation-chain.md#isiso31661numeric), [isISO31661Alpha2()](../api/validation-chain.md#isiso31661alpha2), [isISO31661Alpha3()](../api/validation-chain.md#isiso31661alpha3), [isISO4217()](../api/validation-chain.md#isiso4217), [isISO15924()](../api/validation-chain.md#isiso15924), [isISRC()](../api/validation-chain.md#isisrc), [isIn()](../api/validation-chain.md#isin), [isInt()](../api/validation-chain.md#isint), [isJSON()](../api/validation-chain.md#isjson), [isJWT()](../api/validation-chain.md#isjwt), [isLatLong()](../api/validation-chain.md#islatlong), [isLength()](../api/validation-chain.md#islength), [isLicensePlate()](../api/validation-chain.md#islicenseplate), [isLocale()](../api/validation-chain.md#islocale), [isLowercase()](../api/validation-chain.md#islowercase), [isLuhnNumber()](../api/validation-chain.md#isluhnnumber), [isMagnetURI()](../api/validation-chain.md#ismagneturi), [isMailtoURI()](../api/validation-chain.md#ismailtouri), [isMACAddress()](../api/validation-chain.md#ismacaddress), [isMD5()](../api/validation-chain.md#ismd5), [isMimeType()](../api/validation-chain.md#ismimetype), [isMobilePhone()](../api/validation-chain.md#ismobilephone), [isMongoId()](../api/validation-chain.md#ismongoid), [isMultibyte()](../api/validation-chain.md#ismultibyte), [isNumeric()](../api/validation-chain.md#isnumeric), [isOctal()](../api/validation-chain.md#isoctal), [isPassportNumber()](../api/validation-chain.md#ispassportnumber), [isPort()](../api/validation-chain.md#isport), [isPostalCode()](../api/validation-chain.md#ispostalcode), [isRgbColor()](../api/validation-chain.md#isrgbcolor), [isRFC3339()](../api/validation-chain.md#isrfc3339), [isSemVer()](../api/validation-chain.md#issemver), [isSlug()](../api/validation-chain.md#isslug), [isStrongPassword()](../api/validation-chain.md#isstrongpassword), [isSurrogatePair()](../api/validation-chain.md#issurrogatepair), [isTaxID()](../api/validation-chain.md#istaxid), [isTime()](../api/validation-chain.md#istime), [isURL()](../api/validation-chain.md#isurl), [isULID()](../api/validation-chain.md#isulid), [isUUID()](../api/validation-chain.md#isuuid), [isUppercase()](../api/validation-chain.md#isuppercase), [isVariableWidth()](../api/validation-chain.md#isvariablewidth), [isVAT()](../api/validation-chain.md#isvat), [isWhitelisted()](../api/validation-chain.md#iswhitelisted), [matches()](../api/validation-chain.md#matches)

**Standard sanitizers**

[blacklist()](../api/validation-chain.md#blacklist), [escape()](../api/validation-chain.md#escape), [unescape()](../api/validation-chain.md#unescape), [ltrim()](../api/validation-chain.md#ltrim), [normalizeEmail()](../api/validation-chain.md#normalizeemail), [rtrim()](../api/validation-chain.md#rtrim), [stripLow()](../api/validation-chain.md#striplow), [toBoolean()](../api/validation-chain.md#toboolean), [toDate()](../api/validation-chain.md#todate), [toFloat()](../api/validation-chain.md#tofloat), [toInt()](../api/validation-chain.md#toint), [trim()](../api/validation-chain.md#trim), [whitelist()](../api/validation-chain.md#whitelist)

These are called **standard validators** and **standard sanitizers** in express-validator.

For example, `body('username').isAlpha()` validates that the `username` field contains only
alphabetic characters.

Because validator.js only works with _strings_, express-validator will always **convert fields with a
standard validator/sanitizer to string first**.<br/>
Non-string values are converted according to the following table:

- `Date` objects will use the return of the [`toISOString()` method](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toISOString);
- `null`, `undefined` and `NaN` are converted to an empty string;
- Objects which implement a custom `toString()` will use the return of that method;
- Other objects will use the [default `toString()` method](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/toString);
- All other values are converted into string as-is (such as booleans or numbers).

Each of an array's items is **individually** validated/sanitized according to these rules.<br/>
For example, a validation chain `body('ids').isNumber()` would find two errors when `req.body.ids`
is `[5, '33', 'abc', 'def']`.

:::info

Please report bugs in the validators/sanitizers (such as a value that shouldn't be valid but is, or
vice versa) to [validator.js](https://github.com/validatorjs/validator.js).

:::

## Chaining order

The order in which you call methods on a validation chain _usually_ matters.<br/>
They are almost always run in the order that they are specified, therefore you can tell what a validation
chain will do just by reading its definition, from first chained method to last.

Take the following snippet as an example:

```ts
// Validate if search_query is not empty, then trim it
query('search_query').notEmpty().trim();
```

In this case, if the user passes a `search_query` value that is composed of whitespaces only,
it won't be empty, therefore the validation passes.
But since the `.trim()` sanitizer is there, the whitespaces will be removed, and the field will become empty,
so you actually end up with a false positive.

Now, compare it with the below snippet:

```ts
// Trim search_query, then validate if it's not empty
query('search_query').trim().notEmpty();
```

This chain will more sensibly remove whitespaces, _and then_ validate if the value is not empty.

One exception to this rule is [`.optional()`](../api/validation-chain.md#optional):
It can be placed at any point in the chain and it will mark the chain as optional the same way.

## Reusing validation chains {#reusing}

Validation chains are **mutable**.<br/>
This means that calling methods on one will cause the original chain object to be updated,
just like any references to it.

If you wish to reuse the same chain, it's a good idea to return them from functions:

```ts
const createEmailChain = () => body('email').isEmail();
app.post('/login', createEmailChain(), handleLoginRoute);
app.post('/signup', createEmailChain().custom(checkEmailNotInUse), handleSignupRoute);
```

:::danger

Storing chains _and then_ calling methods on them might cause bugs.<br/>
The following shows how the e-mail not in use validation ends up running not only for the sign-up page,
but also for the login page:

```ts
const baseEmailChain = body('email').isEmail();
app.post('/login', baseEmailChain, handleLoginRoute);
app.post('/signup', baseEmailChain.custom(checkEmailNotInUse), handleSignupRoute);
```

:::

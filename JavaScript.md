# About this notebook

**Edition 2.0 · Offline-first reference · JavaScript only**  
**JavaScript → Node.js → HTTP → Express 5 → MongoDB → Mongoose → Testing → Production**

> A practical desk reference for learning, building, debugging and maintaining real backend projects. Type the examples yourself. Change the values. Predict the result. Run the code. Explain what happened.

**For the learner:** This notebook assumes basic computer and VS Code use, but it does not assume strong programming knowledge. It uses plain JavaScript, not TypeScript. It is intentionally more detailed than a quick cheat sheet, but it is not a replacement for steady practice.

**Version note:** Examples use modern JavaScript ES modules and Express 5 conventions. Node.js, Express, MongoDB and Mongoose continue to evolve. The official documentation links near the end are the authority for version-specific behaviour. Do not upgrade a working project just because a newer major version exists.

---

# How to use this notebook

1. Follow the learning path in order. Do not jump directly to authentication or deployment before you understand functions, arrays, objects, promises and HTTP.
2. Read a small section, close the notebook, and explain the idea aloud in your own words.
3. Type examples into VS Code. Do not only copy and paste them.
4. Before running code, predict its output. Then compare your prediction with the real output.
5. When code fails, go to **Part 18: Error Investigation Playbook**. Do not randomly change several things at once.
6. Record unfamiliar errors in **Part 23: Personal Error Journal**. Write the cause in your own words, not only the fix.
7. Revisit the exercises after a day or two without looking at the solutions.

## Your learning route

| Stage | Learn | You should be able to… |
|---|---|---|
| 1. JavaScript foundations | Values, variables, operators, conditions, loops | Read and write small programs |
| 2. Working with data | Functions, arrays, objects, methods | Transform real data confidently |
| 3. Modern JavaScript | Scope, modules, errors, promises, async/await | Organise code and handle asynchronous work |
| 4. Node.js | Runtime, npm, files, environment, modules | Run JavaScript outside the browser |
| 5. Web fundamentals | HTTP, JSON, status codes, REST | Understand client/server communication |
| 6. Express | Routing, middleware, controllers, validation | Build a structured API |
| 7. MongoDB | Documents, queries, indexes, modelling | Design and query data safely |
| 8. Mongoose | Schemas, models, validation, queries | Connect application logic to MongoDB |
| 9. Professional backend | Authentication, authorization, security, testing | Build safer, testable APIs |
| 10. Operations | Logging, configuration, deployment, debugging | Diagnose and operate an application |

## A realistic study loop

- **Learn:** one concept at a time.
- **Recall:** write the definition or explain it without looking.
- **Practise:** complete a small exercise.
- **Apply:** use the concept in a project.
- **Debug:** deliberately create one small mistake and learn how to identify it.
- **Review:** revisit older exercises. Understanding is stronger when you can reproduce it later.

---

# Part 1 — The developer's mental model

## 1.1 The important pieces

| Name | What it is | What it does |
|---|---|---|
| JavaScript | Programming language | Describes the instructions your program runs |
| Node.js | JavaScript runtime | Runs JavaScript outside a browser and provides server-side APIs |
| npm | Package manager and script runner | Installs project packages and runs commands from `package.json` |
| Express | Web framework for Node.js | Handles HTTP routes, middleware and responses |
| MongoDB | Document database | Stores data as BSON documents in collections |
| Mongoose | ODM library | Defines schemas and models and provides helpers for MongoDB |
| VS Code | Code editor | Helps you write, navigate, run and debug code |
| Git | Version control system | Records changes and lets you return to earlier versions |

Do not confuse the language with its runtime or framework. Express is not JavaScript. Mongoose is not a database. MongoDB is not a programming language.

## 1.2 Browser JavaScript versus Node.js

Browser JavaScript can work with the page through the DOM, handle clicks and use browser APIs. Node.js does not provide the browser DOM by default. Node.js provides server-side capabilities such as filesystem access, processes, streams and network servers.

```text
Browser
  JavaScript + DOM + browser APIs
             |
             | HTTP request
             v
Node.js application
  JavaScript + Node.js APIs
             |
          Express
  routes → middleware → handlers
             |
          Mongoose
             |
          MongoDB
```

## 1.3 The journey of a backend request

1. A client sends an HTTP request to your server.
2. Node.js accepts the connection and Express receives the request.
3. Middleware runs in its registered order.
4. A route matches the HTTP method and URL.
5. The handler validates input and checks authentication/permissions.
6. Application logic reads or changes data, often through Mongoose.
7. The server sends an HTTP response with a status code and usually JSON.
8. The client handles that response.

A useful rule: **the route receives the request; application logic decides what should happen; the database stores data; the response tells the client what happened.**

## 1.4 Run and inspect your tools

In the VS Code terminal:

```powershell
node --version
npm --version
Get-Location
Get-ChildItem
```

Run a file:

```powershell
node app.js
```

Stop a running local server with `Ctrl + C` in the terminal that started it.

---

# Part 2 — JavaScript foundations

## 2.1 Variables: `const` and `let`

Use `const` by default. Use `let` only when you need to reassign the variable. Avoid `var` in new code unless you are working with older code that uses it.

```js
const username = "Zeeshan";
let wallet = 2000;

wallet = wallet + 500;
console.log(username, wallet); // Zeeshan 2500
```

`const` prevents reassignment of the variable binding. It does not freeze the contents of an object or array.

```js
const user = { name: "Ali" };
user.name = "Sara"; // allowed: object property changed
// user = {};       // TypeError: reassignment is not allowed
```

## 2.2 Values and data types

| Type | Example | Notes |
|---|---|---|
| String | `"hello"` | Text |
| Number | `42`, `3.14` | Integers and decimals use the Number type |
| BigInt | `123n` | Large integers when needed |
| Boolean | `true`, `false` | Logical true/false |
| Undefined | `undefined` | A value has not been assigned |
| Null | `null` | An intentional absence of a value |
| Object | `{ name: "Ali" }` | Key/value structure |
| Array | `[10, 20, 30]` | Ordered collection |

```js
console.log(typeof "hello"); // string
console.log(typeof 42);      // number
console.log(typeof true);    // boolean
console.log(typeof undefined); // undefined
console.log(typeof null);    // object (historical JavaScript behaviour)
```

## 2.3 Strings and template literals

```js
const firstName = "Ali";
const city = "Lahore";
const message = `Hello ${firstName}, welcome to ${city}.`;

console.log(message);
```

Template literals use backticks and `${...}` to insert expressions. They are usually easier to read than long string concatenations.

## 2.4 Type conversion

Values arriving from an HTML input, URL parameter or environment variable are often strings. Convert them deliberately.

```js
const priceText = "250";
const price = Number(priceText);

console.log(price + 50); // 300
console.log(Number("hello")); // NaN
console.log(Number.isNaN(Number("hello"))); // true
```

Useful conversions: `Number(value)`, `String(value)`, `Boolean(value)`, `parseInt(value, 10)`.

Do not use `parseInt()` as a general substitute for validation. For example, `parseInt("12abc", 10)` returns `12`; that may hide invalid input.

## 2.5 Truthy and falsy values

Falsy values are `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined` and `NaN`. Almost everything else is truthy, including empty arrays `[]` and empty objects `{}`.

```js
const name = "";
if (!name) {
  console.log("Name is empty");
}
```

## 2.6 Operators

| Group | Operators | Example |
|---|---|---|
| Arithmetic | `+ - * / % **` | `10 % 3` gives `1` |
| Assignment | `= += -= *= /=` | `wallet += 100` |
| Comparison | `=== !== > < >= <=` | `age >= 18` |
| Logical | `&& || !` | `isLoggedIn && isAdmin` |
| Nullish | `??` | `name ?? "Guest"` |
| Optional chaining | `?.` | `user.profile?.name` |

Prefer strict equality (`===` and `!==`) because it does not perform automatic type conversion.

```js
5 == "5";  // true: coercion occurs
5 === "5"; // false: different types
```

`||` chooses the right side when the left side is falsy. `??` chooses the right side only when the left side is `null` or `undefined`.

```js
const count = 0;
console.log(count || 10); // 10
console.log(count ?? 10); // 0
```

## 2.7 Conditions

```js
const balance = 1200;

if (balance >= 1000) {
  console.log("Enough balance");
} else if (balance > 0) {
  console.log("Low balance");
} else {
  console.log("No balance");
}
```

Use `switch` when comparing one value with several known cases. Use `if / else` when conditions are different expressions.

## 2.8 Loops

```js
for (let index = 0; index < 3; index++) {
  console.log(index);
}

const names = ["Ali", "Sara", "Zain"];
for (const name of names) {
  console.log(name);
}
```

- `for...of` visits values in an iterable such as an array.
- `for...in` visits enumerable keys; it is usually not the best array loop.
- `while` is useful when repetition depends on a condition.
- Avoid loops that never change the condition; they can run forever.

---

# Part 3 — Functions and reusable logic

## 3.1 Function declaration and return

A function packages reusable behaviour. Parameters are inputs. `return` sends a result back to the caller.

```js
function add(a, b) {
  return a + b;
}

const result = add(10, 5);
console.log(result); // 15
```

`console.log()` displays a value. `return` gives a value back to the code that called the function. They are not interchangeable.

## 3.2 Function expression and arrow function

```js
const multiply = function (a, b) {
  return a * b;
};

const subtract = (a, b) => a - b;
const greet = name => `Hello, ${name}`;
```

Arrow functions have lexical `this`; they do not create their own `this`. Use ordinary methods/functions when you need the function's own `this` behaviour.

## 3.3 Parameters, defaults and validation

```js
function createGreeting(name = "friend") {
  return `Hello, ${name}`;
}

function divide(a, b) {
  if (typeof a !== "number" || typeof b !== "number") {
    throw new TypeError("Both values must be numbers");
  }
  if (b === 0) {
    throw new RangeError("Cannot divide by zero");
  }
  return a / b;
}
```

Validate assumptions at the boundary of a function. Do not let invalid values travel through many files before failing.

## 3.4 Scope

- **Global scope:** accessible throughout the relevant script/module environment.
- **Function scope:** variables declared inside a function belong to that function.
- **Block scope:** `let` and `const` declared inside `{}` belong to that block.

```js
const appName = "My API";

function showName() {
  const localMessage = "Hello";
  console.log(appName, localMessage);
}

showName();
// console.log(localMessage); // ReferenceError
```

## 3.5 Closures

A closure is when a function retains access to variables from the scope where it was created, even after that outer function has finished running.

```js
function createCounter() {
  let count = 0;

  return function increment() {
    count += 1;
    return count;
  };
}

const counter = createCounter();
console.log(counter()); // 1
console.log(counter()); // 2
```

Closures are useful for private state, callbacks and function factories.

---

# Part 4 — Arrays and objects: real application data

## 4.1 Arrays

An array stores an ordered list of values.

```js
const scores = [80, 65, 92];
console.log(scores[0]); // 80
console.log(scores.length); // 3
```

Common mutating methods change the original array:

| Method | Meaning | Mutates original? |
|---|---|---|
| `push()` | Add to end | Yes |
| `pop()` | Remove from end | Yes |
| `shift()` | Remove from start | Yes |
| `unshift()` | Add to start | Yes |
| `splice()` | Insert/remove in place | Yes |
| `sort()` | Sort in place | Yes |
| `reverse()` | Reverse in place | Yes |

Common non-mutating methods return a new array or a value:

| Method | Meaning | Returns |
|---|---|---|
| `map()` | Transform each item | New array |
| `filter()` | Keep matching items | New array |
| `find()` | First matching item | Item or `undefined` |
| `findIndex()` | Index of first match | Number or `-1` |
| `some()` | At least one matches? | Boolean |
| `every()` | All match? | Boolean |
| `includes()` | Contains value? | Boolean |
| `reduce()` | Combine into one result | Any accumulator result |

```js
const products = [
  { name: "Keyboard", price: 2500, active: true },
  { name: "Mouse", price: 1200, active: false },
  { name: "Monitor", price: 30000, active: true },
];

const names = products.map(product => product.name);
const activeProducts = products.filter(product => product.active);
const keyboard = products.find(product => product.name === "Keyboard");
const total = products.reduce((sum, product) => sum + product.price, 0);
```

Choose the method based on the job. Do not use `map()` when you only want a side effect; use `for...of` for that.

## 4.2 `map()` versus `forEach()`

```js
const numbers = [1, 2, 3];

const doubled = numbers.map(number => number * 2); // [2, 4, 6]

numbers.forEach(number => {
  console.log(number); // side effect; return value is ignored
});
```

`map()` creates a transformed array. `forEach()` runs a callback for each item and returns `undefined`.

## 4.3 Objects

Objects store related values as key/value pairs.

```js
const user = {
  name: "Ali",
  email: "ali@example.com",
  isActive: true,
};

console.log(user.name);
console.log(user["email"]);
```

Use dot notation when the property name is known. Use bracket notation for dynamic property names.

## 4.4 Destructuring, spread and rest

```js
const user = { name: "Ali", role: "member" };
const { name, role } = user;

const original = [1, 2, 3];
const copied = [...original];

function logUser(name, ...details) {
  console.log(name, details);
}
```

Spread creates a shallow copy. Nested objects remain shared references unless you copy them separately. Avoid assuming that `[...items]` or `{ ...user }` deep-clones nested data.

## 4.5 Optional chaining and safe fallback

```js
const city = user.profile?.address?.city ?? "Unknown";
```

Optional chaining prevents a property access from throwing when the left side is `null` or `undefined`. It does not validate that the final value has the correct type.

## 4.6 `Object` helpers

```js
const settings = { theme: "dark", notifications: true };

Object.keys(settings);   // ["theme", "notifications"]
Object.values(settings); // ["dark", true]
Object.entries(settings); // [["theme", "dark"], ...]
```

These are useful when you need to inspect, loop over or transform object properties.

---

# Part 5 — Errors, JSON and modules

## 5.1 JavaScript error types

| Error type | General meaning |
|---|---|
| `SyntaxError` | Code cannot be parsed |
| `ReferenceError` | A name is not available in the current scope |
| `TypeError` | An operation is invalid for the value/type |
| `RangeError` | A value is outside an allowed range |
| `URIError` | A URI encoding/decoding operation failed |
| `AggregateError` | Several errors are grouped together |

An error message is a clue, not always the full cause. Read the stack trace and inspect the exact value involved.

## 5.2 `try`, `catch` and `finally`

```js
try {
  const parsed = JSON.parse('{"name":"Ali"}');
  console.log(parsed.name);
} catch (error) {
  console.error("Could not parse JSON:", error.message);
} finally {
  console.log("This runs whether the operation succeeds or fails");
}
```

Use `try/catch` when you can do something meaningful with the failure: add context, recover, clean up or translate it. Do not wrap every line in a separate empty `try/catch`.

## 5.3 Throwing your own errors

```js
function getDiscount(price) {
  if (typeof price !== "number" || !Number.isFinite(price)) {
    throw new TypeError("price must be a finite number");
  }
  if (price < 0) {
    throw new RangeError("price cannot be negative");
  }
  return price * 0.1;
}
```

Throw an error when a function cannot complete its job. Catch it at a layer that can decide what response or recovery is appropriate.

## 5.4 JSON

JSON is a text format used to exchange structured data. It supports strings, numbers, booleans, `null`, arrays and objects. JSON does not support functions, `undefined`, comments or `BigInt` values.

```js
const user = { name: "Ali", active: true };
const jsonText = JSON.stringify(user);
const objectAgain = JSON.parse(jsonText);
```

Remember: `JSON.stringify()` converts a JavaScript value to JSON text. `JSON.parse()` converts valid JSON text into a JavaScript value.

## 5.5 Modules: `export` and `import`

Use modules to split code into focused files.

```js
// math.js
export function add(a, b) {
  return a + b;
}

// app.js
import { add } from "./math.js";
console.log(add(2, 3));
```

For Node.js ES modules, use a `package.json` with `"type": "module"` or use the `.mjs` extension. Do not mix CommonJS (`require`, `module.exports`) and ES modules (`import`, `export`) without understanding the project configuration.

---

# Part 6 — Asynchronous JavaScript

## 6.1 Why async exists

Reading a file, querying a database or calling another server can take time. Asynchronous programming lets Node.js start an operation and continue handling other work while waiting for the result.

Async does not mean every task becomes faster. It is especially useful for I/O waiting. CPU-heavy synchronous work can still block the event loop.

## 6.2 Promise states

A Promise represents a result that may be available later. It is pending, fulfilled or rejected.

```js
const task = new Promise((resolve, reject) => {
  const succeeded = true;
  if (succeeded) resolve("Done");
  else reject(new Error("Task failed"));
});

task.then(result => console.log(result)).catch(error => console.error(error));
```

## 6.3 `async` and `await`

An `async` function always returns a Promise. `await` waits for a Promise result inside an async function.

```js
async function loadUser() {
  try {
    const response = await fetch("https://example.com/api/user");
    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }
    const user = await response.json();
    return user;
  } catch (error) {
    console.error("Could not load user:", error.message);
    throw error; // rethrow when the caller must know it failed
  }
}
```

`fetch()` generally rejects on network-level failures, not just because the server returned a 404 or 500. Check `response.ok` or `response.status` yourself.

## 6.4 Sequential versus parallel work

Sequential: the second operation starts after the first finishes.

```js
const user = await getUser();
const orders = await getOrders(user.id);
```

Parallel: independent operations can run together.

```js
const [users, products] = await Promise.all([
  getUsers(),
  getProducts(),
]);
```

`Promise.all()` rejects as soon as one input rejects. Use `Promise.allSettled()` when you need the outcome of every independent task, even if some fail.

## 6.5 Avoid unhandled promises

Bad: starting async work and ignoring its Promise can hide failures.

```js
// Risky if saveUser() can reject and nobody handles the Promise.
saveUser(user);
```

Better:

```js
await saveUser(user);
// or, when intentionally running background work:
void saveUser(user).catch(error => logger.error({ error }, "Background save failed"));
```

Do not use `void` as a magic fix. It only makes the intention explicit; the rejection still needs a handler.

## 6.6 Timers and event loop basics

Callbacks, Promise jobs and timers are scheduled by the runtime. Do not assume a `setTimeout(..., 0)` callback runs immediately. The event loop is not a simple line-by-line timer queue.

For backend work, remember this practical rule: **avoid expensive synchronous operations on the main event loop**, especially inside request handlers.

---

# Part 7 — Node.js and npm

## 7.1 Node.js runtime

Node.js executes JavaScript outside the browser. Your existing Node.js 22 installation is in the LTS line as of this edition date, so it is suitable for learning these fundamentals. Check the official release schedule before choosing a version for a new production project; do not upgrade a working project without a reason. Common built-in modules include:

| Module | Use |
|---|---|
| `node:fs` / `node:fs/promises` | Read and write files |
| `node:path` | Build and inspect file paths |
| `node:url` | Work with URL objects and file URLs |
| `node:crypto` | Cryptographic utilities |
| `node:http` | Low-level HTTP server/client functionality |
| `node:events` | Event emitters |
| `node:process` | Process information and environment |
| `node:assert` | Assertions for tests |
| `node:test` | Built-in test runner |

Node built-ins do not need to be installed with npm.

## 7.2 Create a project

In a new empty folder:

```powershell
npm init -y
```

This creates `package.json`. Before running package commands, check that the terminal is in the project root.

For an ES module project, add this field to `package.json`:

```json
{
  "type": "module"
}
```

A minimal script can look like this:

```json
{
  "name": "practice-api",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "start": "node src/server.js",
    "dev": "node --watch src/server.js",
    "test": "node --test"
  }
}
```

Only use scripts and commands that match your project. Do not overwrite an existing `package.json` without inspecting it first.

## 7.3 `package.json` versus lockfile

- `package.json` declares project metadata, scripts and dependency ranges.
- `package-lock.json` records the dependency tree npm resolved so installations can be reproduced more consistently.
- `node_modules/` contains installed package files and is generated locally.

Do not manually edit package-lock contents. Use package-manager commands when you intentionally change dependencies. Never delete `node_modules` as a first troubleshooting step; inspect the actual error first.

## 7.4 Dependencies

- **dependencies:** packages needed when the application runs.
- **devDependencies:** tools generally used for development, formatting, linting or testing.
- **transitive dependencies:** packages installed because another package needs them.

Useful commands:

```powershell
npm install
npm install express
npm install --save-dev nodemon
npm uninstall package-name
npm list --depth=0
npm outdated
```

Run install/uninstall/update commands only when you intend to change the project dependencies. If installation fails, capture the complete error before retrying.

## 7.5 Environment variables

Environment variables keep environment-specific configuration outside source code.

```js
const port = Number(process.env.PORT ?? 3000);
const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL is required");
}
```

A `.env` file is commonly loaded with a package such as `dotenv`, or with supported Node.js environment-file options. Never commit real passwords, tokens or private keys. Add local secret files to `.gitignore` and provide an example file with placeholder values.

## 7.6 File paths

Use `node:path` rather than manually joining strings with slash characters. Path separators differ across operating systems.

```js
import path from "node:path";

const uploadsPath = path.join(process.cwd(), "uploads");
console.log(uploadsPath);
```

## 7.7 Logging

Use a logger or structured `console` output while learning. Log useful context, but never log passwords, access tokens, secret keys or complete sensitive personal records.

```js
console.info({ userId: "user_123" }, "User profile requested");
console.error({ message: error.message }, "Database operation failed");
```

---

# Part 8 — Web and HTTP fundamentals

## 8.1 What is HTTP?

HTTP is the request/response protocol used by clients and servers. A request has a method, URL, headers and sometimes a body. A response has a status code, headers and often a body.

```text
Request
  Method: POST
  Path: /api/users
  Header: Content-Type: application/json
  Body: { "name": "Ali" }

Response
  Status: 201 Created
  Header: Content-Type: application/json
  Body: { "id": "...", "name": "Ali" }
```

## 8.2 Common HTTP methods

| Method | Typical purpose | Idempotent? |
|---|---|---|
| GET | Read a resource | Yes |
| POST | Create or trigger an operation | Usually no |
| PUT | Replace a resource | Yes, when designed correctly |
| PATCH | Partially update a resource | Depends on operation design |
| DELETE | Remove a resource | Intended to be idempotent |

Idempotent means repeating the same request has the same intended effect as sending it once. It does not mean the response must be byte-for-byte identical.

## 8.3 Status codes you should know

| Code | Meaning | Typical use |
|---|---|---|
| 200 | OK | Successful read/update/action |
| 201 | Created | Resource created |
| 202 | Accepted | Work accepted for later processing |
| 204 | No Content | Success with no response body |
| 400 | Bad Request | Malformed or invalid request |
| 401 | Unauthorized | Missing/invalid authentication |
| 403 | Forbidden | Authenticated but not allowed |
| 404 | Not Found | Resource/route not found or intentionally hidden |
| 409 | Conflict | Duplicate or conflicting state |
| 422 | Unprocessable Content | Syntactically valid but semantically invalid input |
| 429 | Too Many Requests | Rate limit reached |
| 500 | Internal Server Error | Unexpected server failure |
| 502 | Bad Gateway | Upstream server returned an invalid response |
| 503 | Service Unavailable | Service temporarily unavailable |
| 504 | Gateway Timeout | Upstream response timed out |

Do not return 200 for every situation. Choose a status code that communicates the result accurately.

## 8.4 Headers you will see

| Header | Purpose |
|---|---|
| `Content-Type` | Format of the request/response body |
| `Authorization` | Credentials, often a Bearer token |
| `Accept` | Response formats the client can handle |
| `Origin` | Origin sending a browser request; relevant to CORS |
| `Cache-Control` | Caching instructions |
| `Set-Cookie` | Instructs the browser to store a cookie |

## 8.5 JSON request bodies

For JSON requests, the client normally sends `Content-Type: application/json`. Express must use JSON parsing middleware before routes that read `req.body`.

```js
app.use(express.json());
```

Without a suitable body parser, `req.body` may be undefined. Never assume that client input is trustworthy just because it is JSON.

## 8.6 REST-style resource design

Example users API:

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/users` | List users |
| GET | `/api/users/:id` | Get one user |
| POST | `/api/users` | Create user |
| PATCH | `/api/users/:id` | Update selected fields |
| DELETE | `/api/users/:id` | Delete user |

Prefer nouns for resource paths. Keep URLs predictable. Use query parameters for filtering, sorting and pagination.

## 8.7 Query parameters and pagination

Example: `GET /api/products?page=2&limit=20&sort=price`

Validate values. Put a maximum limit on page size. Do not trust arbitrary sort fields or database field names from the client.

Offset pagination is easy to understand. Cursor pagination can be more efficient and stable for large or frequently changing datasets. Choose based on the use case.

## 8.8 CORS in plain language

Cross-Origin Resource Sharing is a browser security mechanism. A server uses CORS response headers to tell browsers which origins may read responses. CORS is not authentication and does not stop non-browser clients from calling your API.

When a browser reports a CORS error, inspect the server's CORS configuration, the exact frontend origin, credentials settings and preflight `OPTIONS` request. Do not solve it by allowing every origin with credentials.

---

# Part 9 — Express 5

## 9.1 What Express does

Express is a Node.js web framework. It provides routing and middleware so you do not have to build every HTTP detail manually.

## 9.2 Typical project structure

```text
my-api/
├── src/
│   ├── app.js
│   ├── server.js
│   ├── config/
│   │   └── database.js
│   ├── routes/
│   │   └── user.routes.js
│   ├── controllers/
│   │   └── user.controller.js
│   ├── services/
│   │   └── user.service.js
│   ├── models/
│   │   └── user.model.js
│   ├── middleware/
│   │   ├── error.middleware.js
│   │   └── not-found.middleware.js
│   └── utils/
│       └── async-handler.js
├── tests/
├── .env
├── .env.example
├── .gitignore
└── package.json
```

This is a teaching structure, not a law. For a small practice app, fewer files may be clearer. Split code when the separation makes responsibilities easier to understand.

## 9.3 App setup and server startup

Keep application configuration separate from starting the network listener. This makes the app easier to test.

```js
// src/app.js
import express from "express";
import userRoutes from "./routes/user.routes.js";
import { notFound } from "./middleware/not-found.middleware.js";
import { errorHandler } from "./middleware/error.middleware.js";

const app = express();

app.use(express.json({ limit: "1mb" }));
app.use("/api/users", userRoutes);
app.use(notFound);
app.use(errorHandler);

export default app;
```

```js
// src/server.js
import app from "./app.js";
import { connectDatabase } from "./config/database.js";

const PORT = Number(process.env.PORT ?? 3000);

await connectDatabase();
app.listen(PORT, () => {
  console.log(`API listening on port ${PORT}`);
});
```

Load and validate environment configuration before connecting. In production, also implement graceful shutdown and structured logging.

## 9.4 Routes

A route maps an HTTP method and path to a handler.

```js
// src/routes/user.routes.js
import { Router } from "express";
import { getUsers, getUserById } from "../controllers/user.controller.js";

const router = Router();

router.get("/", getUsers);
router.get("/:id", getUserById);

export default router;
```

The full paths become `/api/users` and `/api/users/:id` because the router is mounted at `/api/users`.

## 9.5 Request properties

| Express property | Contains |
|---|---|
| `req.params` | Values from route segments such as `:id` |
| `req.query` | Query string values |
| `req.body` | Parsed request body |
| `req.headers` | Request headers |
| `req.method` | HTTP method |
| `req.originalUrl` | Original request URL |

These values are supplied by the client. Validate them before using them.

## 9.6 Middleware

Middleware functions run during the request/response cycle. They can inspect or change the request, end the response, or pass control onward.

```js
function requestLogger(req, res, next) {
  console.log(req.method, req.originalUrl);
  next();
}

app.use(requestLogger);
```

Middleware order matters. A JSON body parser must be registered before routes that need `req.body`. Error middleware must be registered after the routes and not-found middleware.

## 9.7 Controller versus service

- **Route:** declares which handler responds to a path.
- **Controller:** translates HTTP request details into an application operation and builds the HTTP response.
- **Service:** contains reusable application/business rules.
- **Model:** represents data and database operations.

Do not create layers only to have more files. Use them when they give code a clear responsibility.

## 9.8 A small controller example

```js
// src/controllers/user.controller.js
import User from "../models/user.model.js";

export async function getUsers(req, res) {
  const users = await User.find().select("name email createdAt").lean();
  res.status(200).json({ data: users });
}

export async function getUserById(req, res) {
  const user = await User.findById(req.params.id)
    .select("name email createdAt")
    .lean();

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  return res.status(200).json({ data: user });
}
```

This example assumes Express 5 and a configured Mongoose model. In a real app, validate the ID, enforce access rules and avoid exposing private fields.

## 9.9 Express 5 async errors

Express 5 forwards rejected Promises from async route handlers and middleware to error handling middleware. That means a rejected `await` in an async handler reaches the error middleware without a manual `try/catch` in every route.

Express 4 does not provide the same automatic handling for rejected async handler Promises. Older Express 4 projects commonly use `try/catch`, `next(error)` or an async wrapper. Always identify your installed major version before copying error-handling examples.

## 9.10 Not-found handler and central error middleware

```js
// src/middleware/not-found.middleware.js
export function notFound(req, res, next) {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
}
```

The central error middleware is the final error-handling layer. It should be registered after the routes and not-found handler. The expanded example in the next section shows one way to translate known application and database failures into safe HTTP responses.

Production rule: do not send stack traces, database details, secrets or internal file paths to clients. Log detailed diagnostics on the server and send a safe response to the client.

## 9.11 Translate known errors safely

The following is the complete error middleware for this example; use it instead of a simpler placeholder handler. A central error handler should convert expected failures into appropriate HTTP responses. Keep unexpected failures as 500 errors. The exact mapping is an application decision; do not expose raw database messages to the client.

```js
// src/utils/app-error.js
export class AppError extends Error {
  constructor(message, statusCode = 400) {
    super(message);
    this.name = "AppError";
    this.statusCode = statusCode;
    this.isOperational = true;
  }
}
```

```js
// Example Express 5 error middleware mapping common Mongoose failures
export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);

  const candidateStatus = Number(error.statusCode ?? error.status ?? 500);
  let statusCode = Number.isInteger(candidateStatus) && candidateStatus >= 400 && candidateStatus <= 599
    ? candidateStatus
    : 500;
  let message = error.isOperational ? error.message : "Internal server error";

  if (error.name === "ValidationError" || error.name === "CastError") {
    statusCode = 400;
    message = "Invalid request data";
  } else if (error.code === 11000) {
    statusCode = 409;
    message = "A record with that unique value already exists";
  }

  if (statusCode >= 500) {
    message = "Internal server error";
    console.error({ error, path: req.originalUrl }, "Request failed");
  }

  return res.status(statusCode).json({ success: false, message });
}
```

This is a teaching pattern, not a universal drop-in handler. Add mappings only for errors your application understands. Log detailed diagnostics privately, never return stack traces, credentials, connection strings or internal database messages. If a Mongoose validation failure is caused by invalid client input, a 400 or 422 response may be appropriate depending on your API convention.

## 9.12 Avoid double responses

Every request should have one response path. After `res.json()`, `res.send()` or `res.end()`, return or otherwise ensure the handler does not send another response.

```js
if (!user) {
  return res.status(404).json({ message: "User not found" });
}

return res.json({ data: user });
```

---

# Part 10 — MongoDB fundamentals

## 10.1 Core terms

| MongoDB | Meaning |
|---|---|
| Database | Container for collections |
| Collection | Group of documents |
| Document | BSON record containing fields and values |
| Field | A named value inside a document |
| `_id` | Unique identifier field; automatically created if absent |
| Index | Data structure that helps queries find records efficiently |

A document can look like this:

```json
{
  "_id": "...",
  "name": "Mechanical Keyboard",
  "price": 2500,
  "inStock": true,
  "tags": ["electronics", "accessories"]
}
```

MongoDB stores BSON, a binary representation that extends JSON with additional types.

## 10.2 CRUD concepts

CRUD means Create, Read, Update and Delete.

| Task | MongoDB operation concept |
|---|---|
| Create | `insertOne()` / `insertMany()` |
| Read | `find()` / `findOne()` |
| Update | `updateOne()` / `updateMany()` |
| Delete | `deleteOne()` / `deleteMany()` |

Mongoose exposes its own model methods for these operations; the concepts are similar but the APIs are not identical.

## 10.3 Query filters

```js
db.products.find({ inStock: true });
db.products.find({ price: { $gte: 1000, $lte: 5000 } });
db.users.find({ role: { $in: ["admin", "editor"] } });
```

Common operators:

| Operator | Meaning |
|---|---|
| `$eq` | Equal |
| `$ne` | Not equal |
| `$gt` / `$gte` | Greater than / greater than or equal |
| `$lt` / `$lte` | Less than / less than or equal |
| `$in` / `$nin` | In / not in a list |
| `$exists` | Field exists |
| `$and` / `$or` | Combine conditions |

Never pass an unvalidated client-supplied object directly as a MongoDB filter. Construct the filter from allowed fields and validated values.

## 10.4 Embed or reference?

**Embed** related data when it is usually read with the parent, has a bounded size and belongs naturally to that record.

**Reference** another document when the related data is large, shared by many records, changes independently or has its own lifecycle.

There is no universal rule. Design around the actual read/write patterns and consistency requirements.

## 10.5 Indexes

Indexes can speed up queries and sorting, but they consume storage and make writes more expensive because the index must also be maintained.

Create indexes for real query patterns, especially frequent filters and sort combinations. Use explain plans and measurement rather than adding indexes to every field.

Unique indexes enforce uniqueness at the database level. They are essential when duplicate values must not be stored.

## 10.6 Aggregation

Aggregation pipelines process documents through stages such as `$match`, `$group`, `$project`, `$sort` and `$limit`.

```js
db.orders.aggregate([
  { $match: { status: "paid" } },
  { $group: { _id: "$customerId", totalSpent: { $sum: "$amount" } } },
  { $sort: { totalSpent: -1 } },
]);
```

Start with a clear filter. Understand each stage before chaining many stages together.

## 10.7 Atomicity and transactions

A single-document write is atomic. Multi-document transactions are available when an operation needs multiple changes to commit or roll back together. Transactions add cost and complexity; use them when the consistency requirement needs them, not automatically for every write.

---

# Part 11 — Mongoose

## 11.1 What Mongoose adds

Mongoose is an ODM (Object Data Modeling) library for Node.js and MongoDB. It provides schemas, models, casting, validation, middleware/hooks, query helpers and population.

MongoDB is still the database. Mongoose is the application library that helps your JavaScript code work with it.

## 11.2 Connect to MongoDB

```js
// src/config/database.js
import mongoose from "mongoose";

export async function connectDatabase() {
  const uri = process.env.DATABASE_URL;
  if (!uri) throw new Error("DATABASE_URL is required");

  await mongoose.connect(uri);
  console.log("MongoDB connected");
}
```

Do not start accepting application traffic before the database connection is ready if the app requires MongoDB to serve requests.

## 11.3 Schema, model and document

- **Schema:** describes allowed fields, types, defaults, validation and options.
- **Model:** compiled interface used to create, query, update and delete documents.
- **Document:** one instance representing a record.

```js
// src/models/user.model.js
import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: 2,
      maxlength: 80,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      lowercase: true,
      trim: true,
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
  },
  { timestamps: true }
);

userSchema.index({ email: 1 }, { unique: true });

const User = mongoose.model("User", userSchema);
export default User;
```

Important: `unique: true` is not a Mongoose validator. It is a helper for creating a MongoDB unique index. Duplicate key failures are database errors and should be handled separately from `ValidationError`.

## 11.4 Validation

Common schema options include:

- `required`
- `min` / `max` for numbers
- `minlength` / `maxlength` for strings
- `enum`
- `match` for regular-expression matching
- custom validators

```js
const productSchema = new mongoose.Schema({
  price: {
    type: Number,
    required: true,
    min: 0,
    validate: {
      validator: Number.isFinite,
      message: "Price must be finite",
    },
  },
});
```

Validation is not a replacement for request validation. Validate incoming HTTP data at the API boundary, then keep schema validation as a second line of defence.

## 11.5 Common query methods

```js
const allUsers = await User.find();
const user = await User.findById(userId);
const byEmail = await User.findOne({ email });
const created = await User.create({ name, email });

await User.findByIdAndUpdate(userId, { name: "Updated" }, {
  new: true,
  runValidators: true,
});

await User.findByIdAndDelete(userId);
```

For updates, understand the options used by the method. Update validators are not enabled in exactly the same way as document save validation. Do not assume a query update validates every rule unless you configure it.

## 11.6 `lean()`

`lean()` returns plain JavaScript objects instead of full Mongoose documents. It can reduce overhead for read-only responses, but those objects do not have normal document methods, getters/setters or change tracking.

```js
const users = await User.find().select("name email").lean();
```

## 11.7 `select()` and protecting fields

Only return fields the client needs. Do not expose password hashes, reset tokens, internal flags or private fields.

```js
const user = await User.findById(userId).select("name email role");
```

Also configure schema-level field protections carefully, but never rely on a single schema option as the only data-exposure control.

## 11.8 `populate()`

`populate()` replaces a referenced ID with data from another collection. It can be convenient, but it may add database work and return more information than intended.

```js
const posts = await Post.find()
  .populate({ path: "author", select: "name" })
  .lean();
```

Select only the fields required. For high-volume pages, consider whether an aggregation or a different data model is more appropriate.

## 11.9 Pagination

```js
const page = Math.max(1, Number(req.query.page) || 1);
const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 10));
const skip = (page - 1) * limit;

const [items, total] = await Promise.all([
  Product.find().sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
  Product.countDocuments(),
]);
```

This is a basic offset-pagination example. Real code should validate numeric values strictly, allow only known sort fields and use cursor pagination where appropriate.

---

# Part 12 — Build a clean API flow

## 12.1 One request from start to finish

```text
HTTP request
    ↓
Express middleware
    ↓
Route
    ↓
Authentication / authorization
    ↓
Request validation
    ↓
Controller
    ↓
Service / business rules
    ↓
Mongoose model
    ↓
MongoDB
    ↓
Response or central error handler
```

Each layer has a purpose. Avoid placing database queries, password checks, permission rules, formatting and response handling in one enormous route function.

## 12.2 Input validation example

The exact validator library is a project choice. The important pattern is to define an allowed shape, reject unexpected/invalid data and pass only validated values onward.

```js
function validateCreateUser(req, res, next) {
  const { name, email } = req.body ?? {};

  if (typeof name !== "string" || name.trim().length < 2) {
    return res.status(400).json({ message: "A valid name is required" });
  }

  if (typeof email !== "string" || !email.includes("@")) {
    return res.status(400).json({ message: "A valid email is required" });
  }

  req.validatedBody = {
    name: name.trim(),
    email: email.trim().toLowerCase(),
  };

  return next();
}
```

This is intentionally a small teaching example, not production-grade email validation. Use a well-maintained validation library for larger applications.

## 12.3 Ownership checks

Authentication tells you who the caller is. Authorization tells you what the caller may do. A user being signed in does not mean they may read every user's records.

Prefer enforcing ownership in the database query itself:

```js
const project = await Project.findOne({
  _id: projectId,
  owner: req.user.id,
});
```

This is safer than loading any record by ID and forgetting to check its owner later. Decide deliberately whether a hidden/foreign resource should return 403 or 404 based on the API's information-disclosure policy.

## 12.4 Consistent response shapes

A simple convention could be:

```json
{
  "success": true,
  "data": {
    "id": "...",
    "name": "Ali"
  }
}
```

For errors:

```json
{
  "success": false,
  "message": "User not found"
}
```

Consistency makes frontend handling easier. Do not expose internal stack traces or raw database messages in public responses.

---

# Part 13 — Authentication and authorization

## 13.1 Authentication versus authorization

- **Authentication:** Who are you?
- **Authorization:** What are you allowed to do?

Example: logging in verifies identity. Checking whether that user owns a project verifies permission to access that project.

## 13.2 Password storage

Never store plaintext passwords. Use a password-hashing algorithm designed for passwords, such as Argon2id or bcrypt, with an appropriate work factor and a maintained library. Password hashing is not the same as fast general-purpose hashing such as SHA-256.

Never log submitted passwords or password hashes. Do not invent your own password-hashing algorithm.

## 13.3 Sessions and JWTs

A session commonly stores session state on the server and gives the client a session identifier. A JWT is a signed token containing claims. They solve related but different design problems.

JWT reminders:

- A signed JWT is not automatically encrypted. Do not put secrets in its payload.
- Verify signature, expected algorithm, issuer/audience where applicable and expiry.
- Keep token lifetimes appropriate to the risk.
- Plan how logout/revocation works; a stateless access token is not automatically revocable.
- Store tokens carefully. Browser storage choices have security trade-offs.
- Refresh-token rotation and revocation require deliberate design.

## 13.4 Authorization checks

Check ownership, organisation membership, roles and resource visibility on the server. Hiding a button in the frontend is not security. Every protected operation must enforce permission on the backend.

---

# Part 14 — Backend security essentials

## 14.1 Treat all input as untrusted

Validate path parameters, query parameters, headers, body fields, uploaded files and data from external services. Use allow-lists for accepted fields. Never pass arbitrary client objects directly into MongoDB query filters or update operators.

## 14.2 Essential protections

| Area | Practical rule |
|---|---|
| Secrets | Keep secrets out of source control and logs |
| Passwords | Hash with a password-hashing algorithm |
| Validation | Validate at the API boundary |
| Authorization | Check ownership/permissions on every protected operation |
| Rate limiting | Limit sensitive and abuse-prone endpoints |
| Headers | Use a security-header middleware such as Helmet when appropriate |
| CORS | Allow only intended frontend origins |
| Database | Use least-privilege credentials and network restrictions |
| Errors | Return safe messages; log details privately |
| Dependencies | Keep dependencies maintained and review security advisories |
| Transport | Use HTTPS in production |
| Uploads | Restrict type, size, name and storage location; never trust the filename |

## 14.3 Mass assignment

Do not blindly accept all fields from `req.body` into a database update. A malicious client could try to change fields such as `role`, `owner` or `isAdmin`.

Bad pattern:

```js
await User.findByIdAndUpdate(userId, req.body);
```

Safer pattern:

```js
const allowedUpdates = {
  name: req.body.name,
  displayName: req.body.displayName,
};

// In real code, remove undefined values and validate the allowed fields first.
await User.findByIdAndUpdate(userId, allowedUpdates, {
  new: true,
  runValidators: true,
});
```

## 14.4 NoSQL injection awareness

Never accept a MongoDB operator object from untrusted input as a filter. Convert and validate expected scalar values, and build the query using known fields and known operators.

## 14.5 Security is continuous

No single package makes an API secure. Security comes from careful design, updated dependencies, configuration, testing, monitoring and reviewing every sensitive operation.

---

# Part 15 — Testing your code

## 15.1 Why test?

Tests provide evidence that code behaves as expected and help catch regressions when you change it. A passing test suite does not prove a system has no bugs, but meaningful tests reduce uncertainty.

## 15.2 Common test levels

| Test | What it checks | Example |
|---|---|---|
| Unit | One small function/module | Price calculation |
| Integration | Several components together | Express route + database model |
| End-to-end | A complete user flow | Sign up → sign in → create resource |

## 15.3 A built-in Node test example

```js
// math.js
export function add(a, b) {
  return a + b;
}
```

```js
// math.test.js
import test from "node:test";
import assert from "node:assert/strict";
import { add } from "./math.js";

test("add returns the sum", () => {
  assert.equal(add(2, 3), 5);
});
```

Run with:

```powershell
node --test
```

Other test tools such as Vitest, Jest and Supertest may be used depending on the project. Learn the testing concepts before focusing on a particular tool.

## 15.4 What to test in an API

- Successful request and expected status code.
- Missing required fields.
- Invalid data types and values.
- Unknown resource ID.
- Unauthenticated request.
- Authenticated user without permission.
- Duplicate unique value.
- Database unavailable or operation fails.
- Pagination boundaries and maximum page size.
- Sensitive fields are not returned.

## 15.5 Test data isolation

Use a separate test database. Do not run test suites against production or real user data. Reset or isolate test data so tests do not depend on execution order.

---

# Part 16 — Logging, configuration and operations

## 16.1 Logs versus debugging output

`console.log()` is useful during learning. In a larger application, use structured logs with levels such as debug, info, warn and error. Include a request ID where possible so events from one request can be connected.

Do not log secrets, passwords, access tokens or highly sensitive personal data.

## 16.2 Configuration

Keep environment-specific values out of the source code:

- port
- database connection string
- allowed frontend origin
- signing keys/secrets
- external service endpoints

Validate required configuration at startup so the application fails clearly rather than failing later during a request.

## 16.3 Health checks

A liveness check answers whether the process is alive. A readiness check answers whether it is ready to receive traffic, including any required dependencies. Do not make a health endpoint expose secrets or internal configuration.

## 16.4 Graceful shutdown

When the process receives a shutdown signal, stop accepting new requests, allow in-flight work to finish within a reasonable timeout, close database/network clients and then exit. A production server should not abruptly abandon active work.

## 16.5 Development versus production

| Development | Production |
|---|---|
| Detailed local errors | Safe client messages |
| Local/test database | Protected production database |
| Debug logs | Structured operational logs |
| Local environment file | Managed secret/configuration system |
| Frequent restarts | Graceful startup/shutdown |
| Relaxed local CORS | Explicit allowed origins |

---

# Part 17 — Professional debugging method

## 17.1 The seven-step investigation loop

1. **Stop and read:** copy the complete error, not only the final line.
2. **Locate:** find the first stack-trace line that points to your own code.
3. **Classify:** syntax, runtime, network, configuration, dependency, database or logic?
4. **Inspect:** print or inspect the exact values, types, paths, URLs and environment used.
5. **Reproduce:** reduce the problem to the smallest case that still fails.
6. **Change one thing:** make one evidence-based change, then run the same reproduction.
7. **Record:** write the cause, fix and verification so you can recognise it next time.

## 17.2 Ask these questions before changing code

- What command did I run?
- Which folder was the terminal in?
- What exact file and line failed?
- What value did I expect?
- What value did I actually get?
- Did the server start? Is the correct port listening?
- Is the database process/cluster available?
- Did environment variables load?
- Did I recently change dependencies or code?
- Can I reproduce the issue every time?

## 17.3 Read a stack trace

A stack trace shows the call path at the time of failure. Start at the top for the error name/message. Then inspect the first relevant frame in your code. Frames inside `node_modules` may be useful, but do not assume the package itself is the root cause; your code may have passed it invalid data.

## 17.4 Use `console` deliberately

```js
console.log("value:", value);
console.dir(value, { depth: 5 });
console.table(items);
console.trace("How did execution reach here?");
console.time("database-query");
// operation
console.timeEnd("database-query");
```

Avoid logging sensitive values. Remove temporary noisy logs when the issue is solved or replace them with appropriate structured logging.

## 17.5 VS Code debugger

1. Click left of a line number to add a breakpoint.
2. Start the program with the Run and Debug panel or a suitable launch configuration.
3. Reproduce the problem.
4. Inspect variables in the Variables panel.
5. Step over, step into or step out to follow execution.
6. Check the call stack to understand how the function was reached.

A breakpoint is often better than adding dozens of `console.log()` statements.

---

# Part 18 — Error Investigation Playbook

This is a diagnostic reference, not a list of guaranteed one-line fixes. The same message can have different causes depending on the line, runtime and environment. Always inspect the full error and reproduce the problem.

## 18.1 JavaScript language errors

| Error/message | What it usually means | First things to inspect |
|---|---|---|
| `SyntaxError` | JavaScript could not parse the code | Missing bracket/quote/comma, invalid syntax, malformed JSON |
| `ReferenceError: x is not defined` | Name `x` is not available in scope | Spelling, declaration, import, scope, execution order |
| `Cannot access 'x' before initialization` | A `let`/`const` binding was accessed before initialization | Declaration order, circular imports, temporal dead zone |
| `TypeError: x is not a function` | The value in `x` cannot be called as a function | Log `typeof x`, inspect import/export, check if value was overwritten |
| `Cannot read properties of undefined` | Code accessed a property on `undefined` | Inspect the object immediately before the failing property access |
| `Cannot read properties of null` | Code accessed a property on `null` | Check query result, optional data, initialization and null handling |
| `x is not iterable` | Code expected an iterable value | Check whether it is an array/string/iterable; inspect the actual value |
| `Assignment to constant variable` | A `const` variable was reassigned | Use `let` only if reassignment is intended; distinguish mutation from reassignment |
| `Maximum call stack size exceeded` | Often uncontrolled recursion or circular calls | Inspect recursive base case and repeated function calls |
| `RangeError: Invalid time value` | Often an invalid Date was formatted | Check `new Date(value)` and `Number.isNaN(date.getTime())` |
| `NaN` appears | A numeric operation received/produced an invalid number | Inspect conversions, missing values, divisions and input strings |
| `Unexpected token` in JSON | Text is not valid JSON for the parser | Inspect the exact raw response/text; check quotes, commas and HTML error pages |

Example: safe access after a database lookup:

```js
const user = await User.findById(id);

if (!user) {
  return res.status(404).json({ message: "User not found" });
}

return res.json({ data: user.name });
```

Do not hide every undefined/null problem with optional chaining. Sometimes the value should never be missing, and you need to find why it is missing.

## 18.2 Node.js and filesystem errors

| Error/code | Meaning | First checks |
|---|---|---|
| `MODULE_NOT_FOUND` / `ERR_MODULE_NOT_FOUND` | Node cannot resolve a module/file | Import path, extension, package installed, current project config |
| `ERR_PACKAGE_PATH_NOT_EXPORTED` | Package does not expose the requested subpath | Check the package's documented exports and supported import path |
| `EADDRINUSE` | Another process is using the port | Find the process listening on that port or choose a free port |
| `ENOENT` | A file/directory/path does not exist | Check exact path, working directory, spelling and whether file was created |
| `EACCES` / `EPERM` | Permission denied | File permissions, protected folder, running process/lock; avoid blindly running as admin |
| `ECONNREFUSED` | Connection was actively refused | Is the target service running? Correct host/port? Container networking? |
| `ECONNRESET` | Connection was reset/closed unexpectedly | Remote service, proxy, network instability, timeout, server crash, connection reuse |
| `ETIMEDOUT` | Operation took too long | Network route, server load, timeout values and remote availability |
| `EPIPE` | Attempted write to a closed pipe/socket | Check whether peer closed connection and whether stream errors are handled |
| `ERR_INVALID_ARG_TYPE` | Function received the wrong argument type | Inspect argument name, type and API documentation |
| `ERR_REQUIRE_ESM` / import-mode errors | Module-system mismatch or incompatible loading path | Inspect `type`, file extension, package version and import style |
| `npm ERR!` | npm command failed; this is a wrapper heading, not the root cause | Read the first specific error above the summary and inspect log path |

### `EADDRINUSE`: find the process on a Windows port

```powershell
netstat -ano | findstr :3000
```

The last column is a PID. Inspect it before stopping anything:

```powershell
tasklist /FI "PID eq 1234"
```

Only stop a process after confirming what it is. Replace `1234` with the actual PID. Do not kill random processes.

### `ENOENT`: inspect the working directory

```powershell
Get-Location
Get-ChildItem
Test-Path .\src\server.js
```

A relative path is resolved from the process's working directory, not necessarily from the file currently open in VS Code.

## 18.3 npm and dependency errors

| Symptom | Possible meaning | Investigation |
|---|---|---|
| `npm install` fails | Registry, network, package, permission or lockfile issue | Read the first concrete error, check connectivity and npm log |
| `ERESOLVE` | Dependency peer requirements conflict | Inspect conflicting package versions; do not force install without understanding |
| `ETARGET` | Requested package version does not exist in the registry | Verify package name and version |
| `E404` from registry | Package/version not found or registry access issue | Check name, registry URL and whether package is private |
| `Missing script: "dev"` | No `dev` script exists in `package.json` | Inspect the scripts object and run a script that exists |
| `Cannot find package ...` | Dependency is not resolvable from this project | Check install status, import spelling and current directory |
| Works on one machine only | Environment/dependency differences | Compare Node version, lockfile, environment and OS-specific paths |

Do not immediately delete `node_modules` or a lockfile. First understand the failing command, exact package, Node/npm version and error. Remove/rebuild generated dependency folders only when you have evidence and have deliberately chosen that recovery step.

## 18.4 Express and HTTP errors

| Symptom/status | Meaning | Investigation |
|---|---|---|
| `req.body` is `undefined` | JSON parser may be missing, registered too late, or request body is not parsed as expected | Check `express.json()` order and request `Content-Type` |
| Route returns 404 | No matching route/resource, wrong method/path, or intentional concealment | Check base URL, router mount path, HTTP method and ID |
| 400 | Request is malformed or invalid | Inspect body, params, query and validation result |
| 401 | Authentication is missing or invalid | Check token/cookie, signature, expiry and auth middleware |
| 403 | User is authenticated but not allowed | Check role, ownership and permission rules |
| 409 | Request conflicts with existing state | Check duplicate fields, unique indexes and state transitions |
| 422 | Input is understood but fails semantic validation | Read validation details and correct client input |
| 429 | Rate limit exceeded | Check limiter policy, client retry behaviour and `Retry-After` if provided |
| 500 | Unexpected server failure | Read server log and stack trace; do not expose internals to client |
| 502 / 503 / 504 | Upstream service, availability or timeout issue | Check downstream health, URL, DNS, timeout and service logs |
| `Cannot set headers after they are sent` | Code attempted to send more than one response or modify headers too late | Find every response path; add `return`; avoid `next()` after sending |
| CORS error in browser | Browser blocked reading the response due to CORS policy | Inspect response headers, allowed origin, credentials and preflight request |
| Request hangs | Response not sent, async operation never settles, or downstream is waiting | Trace handler path; ensure every path responds or forwards an error |
| Async error not handled | Express version/Promise chain may not forward rejection | Identify Express major version; Express 5 forwards rejected handler Promises; Express 4 needs explicit handling/wrapper |

## 18.5 MongoDB and Mongoose errors

| Error/message | Meaning | First checks |
|---|---|---|
| `ValidationError` | Mongoose schema validation failed | Inspect `error.errors`, field path, kind, value and message |
| `CastError` | Mongoose could not cast a value to the schema type | Check route ID, query value, field type and conversion |
| `E11000 duplicate key error` | MongoDB unique index rejected a duplicate value | Inspect `keyPattern`/`keyValue`, index name and existing record |
| `MongoServerSelectionError` | Driver could not select/reach a suitable server | Check MongoDB process/cluster, URI, DNS, network access, TLS and credentials |
| `MongoNetworkError` | Network communication with MongoDB failed | Check server health, network, container mapping and logs |
| `buffering timed out` | Mongoose buffered an operation while connection was not ready | Confirm connection completed before queries and inspect URI/connect errors |
| `DocumentNotFoundError` | A document expected by an operation was not found | Check ID, query filter and whether another operation removed it |
| `VersionError` | Version key/concurrency check detected unexpected document version | Check concurrent updates and versioning strategy |
| `MongoServerError` | Server returned a database error | Read numeric code, codeName, message and operation context |

### Important: `unique` is not a Mongoose validator

A schema field with `unique: true` creates/declares a unique index. A duplicate value is rejected by MongoDB and typically appears as a duplicate-key error (`E11000`), not as a normal Mongoose `ValidationError`. Handle it separately.

### Important: a cast error is not always a missing record

If `findById()` receives an invalid ObjectId string, Mongoose may throw a `CastError` before it can return `null`. Validate identifier format or handle cast failures intentionally.

### Check a MongoDB connection

1. Is MongoDB running locally, or is the Atlas cluster active?
2. Is the connection string correct and loaded into the process?
3. Does the username/password need URL encoding?
4. Does the network/firewall/IP access list allow the connection?
5. Can the machine resolve the hostname/DNS SRV record?
6. Is TLS configured correctly?
7. Does the database user have the required permissions?
8. Did `mongoose.connect()` reject? Read that error before querying.

## 18.6 Frontend/browser-to-API problems

| Symptom | Common causes | Check |
|---|---|---|
| `Failed to fetch` | Network/CORS/TLS/server not reachable | Open API URL directly, inspect Network tab and server logs |
| `Unexpected token '<'` while parsing JSON | Client expected JSON but received HTML, often an error page or wrong URL | Inspect raw response and status before calling `.json()` |
| API returns HTML instead of JSON | Wrong server, fallback page, proxy or unhandled error page | Check actual request URL and `Content-Type` |
| Works in Postman but not browser | CORS, cookies, credentials, mixed content or browser restrictions | Compare headers, origin, cookie settings and preflight |
| Cookie not sent | Domain/path/SameSite/Secure/credentials mismatch | Inspect browser cookie settings and request credentials |
| `401` after refresh | Expired/rejected token, cookie not sent, wrong secret/audience | Inspect authentication path and server-side verification logs |
| Double request in development | React Strict Mode or client effect behaviour may trigger extra development checks | Inspect the caller and environment before changing server logic |

## 18.7 A practical root-cause example

**Error:** `Cannot read properties of null (reading 'name')`

Weak response: add `?.` everywhere and hope the page stops crashing.

Better investigation:

1. Find the line reading `.name`.
2. Identify the object that should contain `name`.
3. Inspect where that object came from.
4. If it came from `findById()`, remember that no matching document returns `null`.
5. Decide the correct behaviour: return 404, show an empty state, or treat missing data as an invalid internal condition.
6. Add a test for the missing-record case.

The correct fix handles the reason the value is absent rather than hiding the symptom.

---

# Part 19 — Project architecture and code quality

## 19.1 Keep responsibilities clear

A maintainable backend makes it easy to answer:

- Where do routes live?
- Where is input validated?
- Where are business rules applied?
- Where does database access happen?
- Where are permissions checked?
- Where are errors translated into HTTP responses?

## 19.2 Naming

Use names that communicate intent:

```js
const activeUsers = users.filter(user => user.isActive);

async function findUserByEmail(email) {
  return User.findOne({ email });
}
```

Prefer `findUserByEmail` over vague names such as `getData` when the behaviour is specific.

## 19.3 Avoid premature abstraction

Do not create a generic repository, base controller, factory or helper for every tiny operation. First understand the repeated problem. Abstract when the shared code is genuinely useful and the abstraction remains simpler than the duplication.

## 19.4 Keep routes thin, but understandable

A thin route/controller should still make the flow easy to follow. Do not split one simple operation across ten files just to imitate a large enterprise codebase.

---

# Part 20 — Practical project ladder

Build these in order. Finish the core requirements before adding extra features.

| Project | Main skills | Core requirements |
|---|---|---|
| 1. CLI expense calculator | Variables, conditions, loops, functions | Add expenses, calculate total, show summary |
| 2. Product filter | Arrays, objects, `filter`, `sort`, `map` | Search, filter by category, sort by price |
| 3. Notes API | Node.js, Express routes, CRUD | Create, list, update and delete notes |
| 4. Task manager API | Express, validation, MongoDB, Mongoose | Tasks belong to users; CRUD and filtering |
| 5. Authentication API | Password hashing, auth middleware, permissions | Sign up, sign in, protected profile and logout strategy |
| 6. Complete small backend | Architecture, tests, security, logging | Consistent errors, validation, pagination and tests |

## 20.1 Project completion checklist

- [ ] I can explain the purpose of the project.
- [ ] I can run it without following a video line by line.
- [ ] Inputs are validated.
- [ ] Success and failure responses use appropriate status codes.
- [ ] Errors reach one predictable handler.
- [ ] Secrets are not committed or logged.
- [ ] Users cannot access another user's private records.
- [ ] Important paths have tests.
- [ ] I can reproduce and investigate a deliberate bug.
- [ ] I can explain the main files and request flow.

---

# Part 21 — Quick-reference desk

## 21.1 JavaScript reminders

```js
// Safe default
const name = "Ali";
let count = 0;

// Comparison
if (count === 0) {}

// Array transformations
const doubled = [1, 2, 3].map(number => number * 2);
const positives = [-1, 0, 5].filter(number => number > 0);

// Object destructuring
const { email } = user;

// Safe nested access
const city = user.profile?.city ?? "Unknown";

// Async error handling
try {
  const result = await doWork();
} catch (error) {
  console.error(error);
  throw error;
}
```

## 21.2 Node/npm reminders

```powershell
node --version
npm --version
npm init -y
npm install
npm install package-name
npm install --save-dev package-name
npm list --depth=0
npm run
npm run dev
node --watch src/server.js
```

`npm run` lists available scripts. A script such as `dev` must exist in `package.json` before `npm run dev` can work.

## 21.3 Express reminders

```js
app.use(express.json());
app.use("/api/users", userRoutes);

router.get("/", getUsers);
router.get("/:id", getUserById);

res.status(201).json({ data: created });
res.status(204).end();

// Error middleware has four parameters:
app.use((error, req, res, next) => {
  // handle error
});
```

## 21.4 Mongoose reminders

```js
await mongoose.connect(process.env.DATABASE_URL);

const user = await User.findById(id);
const users = await User.find({ role: "user" }).lean();
const created = await User.create({ name, email });
await User.findByIdAndDelete(id);
```

Always understand whether a query returns a document, an array, a plain object, `null` or a rejected Promise.

## 21.5 PowerShell troubleshooting commands

```powershell
# Current folder and files
Get-Location
Get-ChildItem

# Check a file or folder
Test-Path .\package.json

# Check versions
node --version
npm --version

# Find a process listening on port 3000
netstat -ano | findstr :3000

# Identify a PID
tasklist /FI "PID eq 1234"

# Test whether a local TCP port is reachable
Test-NetConnection localhost -Port 3000
```

Replace example port/PID values with the values from your error. Inspect before stopping a process.

---

# Part 22 — When you have no internet

## 22.1 Prepare while internet is available

- Keep this notebook downloaded locally.
- Save the official documentation pages you use most often for offline reading where the site permits it.
- Keep project README files and setup instructions in the repository.
- Keep package lockfiles with projects so dependencies can be reproduced.
- Do not assume npm packages can be downloaded offline unless they are already cached or available locally.
- Keep a small set of working code examples you understand.

## 22.2 Your offline debugging routine

1. Re-read the complete error.
2. Search this notebook's error tables using the exact error code/name.
3. Inspect the first relevant line in your own source code.
4. Check the terminal's current directory and project configuration.
5. Log or inspect the exact value that caused the failure.
6. Reduce the code to a small reproduction.
7. Test a single change.
8. Record the result in your error journal.

## 22.3 Build your own local knowledge base

Create a folder such as:

```text
JavaScript Learning/
├── Notebook/
│   ├── JavaScript-Backend-Field-Notebook-v2.pdf
│   ├── JavaScript-Backend-Field-Notebook-v2.html
│   └── JavaScript-Backend-Field-Notebook-v2.md
├── Lessons/
├── Exercises/
├── Projects/
├── Error-Journal/
└── Snippets/
```

A notebook becomes more valuable when it contains your own solved problems. Add the exact error, what you thought it meant, the real cause, the fix and how you verified the fix.

---

# Part 23 — Personal notes and error journal

## Concept note template

**Topic:**  
**My explanation:**  
**When I use it:**  
**Small example:**  
**Mistake I made:**  
**How I corrected it:**  
**Can I explain it without looking?** Yes / Not yet

## Error journal template

| Field | Write this down |
|---|---|
| Date | When it happened |
| Project/folder | Where the error occurred |
| Command/request | What you ran or sent |
| Exact error | Full error text and code |
| Failing file/line | First relevant line in your own code |
| Expected result | What you thought would happen |
| Actual result | What happened instead |
| Root cause | The real reason, in your own words |
| Fix | The smallest change that solved it |
| Verification | What test proved the fix worked |
| Prevention | What you will check next time |

## Questions to investigate later

- What concept still feels confusing?
- Which error have I seen more than once?
- Which project feature can I now build without copying?
- Which part of the request lifecycle can I explain from memory?

---

# Part 24 — Practice exercise bank

Use these exercises after the related chapters. Do not copy a solution from the internet. Write a first attempt, test it, and record what you learned.

## JavaScript foundations

1. Create variables for a product name, price and stock count. Print a sentence using a template literal.
2. Convert a string price to a number and calculate a 10% discount. Handle an invalid number.
3. Write an `if / else` program that labels a wallet balance as empty, low or sufficient.
4. Use a loop to calculate the sum of numbers from 1 to 100.
5. Write a function that accepts a number and returns whether it is even.

## Arrays and objects

6. Given an array of products, return only products that are in stock.
7. Use `map()` to create an array containing only product names.
8. Use `reduce()` to calculate the total price of a shopping cart.
9. Find a user by email. Handle the case where no user matches.
10. Create a shallow copy of an object and explain which nested values are still shared.

## Async JavaScript and Node.js

11. Write an async function that fetches JSON and checks `response.ok`.
12. Run two independent async functions in parallel with `Promise.all()`.
13. Read a text file using `node:fs/promises` and handle a missing-file error.
14. Split a small program into two ES module files and import one function.

## Express and HTTP

15. Create a `GET /api/health` route that returns JSON.
16. Create a route that reads an ID from `req.params` and validates it.
17. Add middleware that logs method and path, then calls `next()`.
18. Add a not-found handler and central error handler in the correct order.
19. Explain the difference between 401 and 403 with a real example.

## MongoDB and Mongoose

20. Design a schema for a task with title, completed and owner fields.
21. Create a unique index for a normalized email field and explain how duplicate errors differ from validation errors.
22. Query tasks belonging to one user and sort newest first.
23. Add pagination with a maximum page size.
24. Explain when you would embed comments in a document and when you would reference them.

## Debugging drills

25. Deliberately access a property on `undefined`. Read the error and locate the failing expression.
26. Start two servers on the same port. Investigate `EADDRINUSE` without killing an unknown process.
27. Request a file that does not exist. Investigate `ENOENT` using the working directory.
28. Make a route send a response twice. Find and fix the second response path.
29. Try to create two records with the same unique email. Identify the duplicate key error and map it to 409.
30. Stop your local database and make one API request. Follow the connection error from server log to root cause.

**Completion standard:** You can explain your code, predict the normal result, describe at least one failure case and debug it without randomly changing unrelated lines.

---

# Part 25 — Glossary

| Term | Plain-English meaning |
|---|---|
| API | A defined way for software to communicate |
| Backend | Server-side logic, data access and application rules |
| Runtime | The environment that executes a program |
| Package | Reusable code distributed for use in projects |
| Dependency | A package or module your project relies on |
| Middleware | Function that runs during the request/response cycle |
| Route | Mapping between an HTTP method/path and handler |
| Controller | Code that coordinates HTTP input and output |
| Service | Code that implements application/business operations |
| ODM | Object Data Modeling library such as Mongoose |
| Schema | Definition of document fields and rules |
| Model | Interface used to work with a data collection |
| Document | One stored MongoDB record |
| Index | Structure used to speed up database lookup/sorting |
| Authentication | Verifying identity |
| Authorization | Checking permission |
| Hashing | One-way transformation commonly used for password storage |
| Token | Value representing claims/credentials under a defined security scheme |
| Promise | Object representing an eventual async result |
| Event loop | Runtime mechanism coordinating asynchronous callbacks and tasks |
| Stack trace | Call path shown when an error occurs |
| Idempotent | Repeating an operation has the same intended effect as doing it once |
| CORS | Browser-enforced cross-origin response access policy |
| CRUD | Create, Read, Update and Delete |
| Validation | Checking whether data meets required rules |
| Sanitization | Transforming or cleaning data for a defined safe use; not a substitute for validation |
| Logging | Recording operational events for diagnosis and monitoring |
| Environment variable | Configuration value provided to a running process |

---

# Part 26 — Official documentation and version checks

These links are included as trusted references. The notebook itself remains readable offline, but opening the links requires internet. Official documentation changes; consult it when an API or option differs from your installed version.

## JavaScript and browser APIs

- MDN JavaScript Guide: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide
- MDN JavaScript Reference: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference
- MDN Fetch API: https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API

## Node.js and npm

- Node.js documentation: https://nodejs.org/docs/latest/api/
- Node.js releases and support status: https://nodejs.org/en/about/previous-releases
- npm documentation: https://docs.npmjs.com/

## Express

- Express 5 guide: https://expressjs.com/en/5x/guide/
- Express routing: https://expressjs.com/en/guide/routing.html
- Express middleware: https://expressjs.com/en/guide/using-middleware.html
- Express error handling: https://expressjs.com/en/guide/error-handling.html

## MongoDB and Mongoose

- MongoDB manual: https://www.mongodb.com/docs/manual/
- MongoDB Node.js driver: https://www.mongodb.com/docs/drivers/node/current/
- MongoDB error codes: https://www.mongodb.com/docs/manual/reference/error-codes/
- Mongoose documentation: https://mongoosejs.com/docs/
- Mongoose validation: https://mongoosejs.com/docs/validation.html
- Mongoose queries: https://mongoosejs.com/docs/queries.html

## Testing and security

- Node.js test runner: https://nodejs.org/api/test.html
- OWASP API Security Top 10: https://owasp.org/API-Security/
- OWASP Password Storage Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html

---

## Final reminder

A strong developer is not someone who never sees errors. A strong developer knows how to stop, inspect evidence, form a sensible hypothesis, test one change and learn from the result.

**Do not measure progress by how many pages you finish. Measure it by what you can explain, build and debug without copying.**

*End of Edition 2.0*















// function orderPizza() {
//     console.log('order Pizza')
//     pizza='🍕'
//     console.log('pizza was ordered')
// }
// orderPizza()
// console.log(`Eat ${pizza}`)
// let pizza
// function orderPizza() {
//   console.log("order Pizza");
//   setTimeout(() => {
//     pizza = "🍕";
//     console.log(`${pizza} is ready`)
//   }, 2000);
//   console.log("pizza was ordered");
// }
// orderPizza();
// console.log('Call Jani')
// console.log(`Eat ${pizza}`);

// function orderPizza(callBack) {
//   setTimeout(() => {
//     const pizza = "🍕";
//     callBack(pizza);
//   }, 2000);
// }
// function pizzaReady(pizza) {
//   console.log(`Eat ${pizza}`);
// }
// orderPizza(pizzaReady);
// console.log(`Call Me`);

// //callback hell
// function thing1(callback) {
//   callback();
// }
// function thing2(callback) {
//   callback();
// }
// function thing3(callback) {
//   callback();
// }

// thing1(() => {
//   thing2(() => {
//     thing3();
//   });
// });

// const storeData = {
//   products: [
//     { id: 1, title: "Keyboard", price: 2500 },
//     { id: 2, title: "Mouse", price: 1200 },
//     { id: 3, title: "Monitor", price: 25000 },
//   ],
//   total: 3,
//   skip: 0,
//   limit: 30,
// };

// storeData.products.forEach((products) => {
//   console.log(products.title);
// });

// const product = storeData.products.map((product) => {
//   return product.title;
// });
// console.log(product);

// const productCards = storeData.products.map((product) => {
//   return {
//     productName: product.title,
//     productPrice: product.price,
//   };
// });
// console.log(productCards);

// async function loadProductNames() {
//   const response = await fetch("https://dummyjson.com/products");
//   const data = await response.json();
//   const name = data.products.map((product) => product.title);
//   console.log(name);
// }
// loadProductNames();

// async function Products() {
//   const response = await fetch("https://dummyjson.com/products");
//   if (!response.ok) {
//     throw new Error(`HTTP ERROR :${response.status}`);
//   }
//   const data = await response.json();
//   // console.log(data)
//   const productInfo = data.products.map((product) => {
//     return {
//       productName: product.title,
//       productPrice: product.price,
//       productCategory: product.category,
//     };
//   });
//   console.log(productInfo);
// }
// Products();

// const response = await fetch("https://dummyjson.com/products/999999");
// if (!response.ok) {
//   throw new Error(`HTTP Error: ${response.status}`);
// }
// console.log(response.ok);
// console.log(response.status);

// async function fetchStoreInventory() {
//   try {
//     console.log("Loading products...");

//     const response = await fetch(
//       "https://dummyjson.com/products"
//     );

//     if (!response.ok) {
//       throw new Error(`HTTP Error: ${response.status}`);
//     }

//     const data = await response.json();

//     console.log(data.products);

//   } catch (error) {
//     console.log("Something went wrong:", error.message);

//   } finally {
//     console.log("Request completed");
//   }
// }

// fetchStoreInventory();

// async function loadProduct() {
//   let isLoading = true;
//   let products = [];
//   let errorMessage = null;
//   console.log("loading product...");
//   try {
//     const response = await fetch("https://dummyjson.com/products");
//     if (!response.ok) {
//       throw new Error(`HTTPS ERROR : ${response.status}`);
//     }
//     const data = response.json();
//     products = data.products;
//   } catch (error) {
//     errorMessage = error.message;
//   } finally {
//     isLoading = true;
//   }
//   if (isLoading) {
//     console.log("loading");
//   } else if (errorMessage) {
//     console.log(`Error:`, errorMessage);
//   } else if (products.length === 0) {
//     console.log("no product found");
//   } else {
//     console.log("product loaded successfully ");
//     products.forEach((product) => {
//       console.log(product.title, product.price);
//     });
//   }
// }
// loadProduct();

// async function searchProducts(searchTerm) {
//   try {
//     const response = await fetch(
//       `https://dummyjson.com/products/search?q=${searchTerm}`
//     );

//     if (!response.ok) {
//       throw new Error("Product search failed");
//     }

//     const data = await response.json();

//     console.log(data.products);

//   } catch (error) {
//     console.log(error.message);
//   }
// }

// searchProducts("laptop");
// searchProducts("beauty");
// searchProducts("watch");



const searchParameters = new URLSearchParams({
  q: "wireless headphones",
  limit: "10"
});

const searchUrl = `https://dummyjson.com/products/search?${searchParameters}`;

console.log(searchUrl);
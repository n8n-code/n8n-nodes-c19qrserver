# @n8n-dev/n8n-nodes-c19qrserver

![c19qrserver Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-c19qrserver.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-c19qrserver)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing c19qrserver API integrations by hand.**

Every time you connect n8n to c19qrserver, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to c19qrserver took 5 minutes, not half a day?**

This node gives you **4+ resources** out of the box: **Authentication**, **Attendees Signins**, **Passwords**, **Team Members**: with full CRUD operations, typed parameters, and zero manual configuration.

---

## What You Get

- **Zero boilerplate**: Resources, operations, and fields are pre-configured and ready to use
- **Full CRUD**: Create, read, update, and delete support where the API allows it
- **Typed parameters**: No more guessing field types
- **Built-in auth**: API key authentication, ready to go
- **Declarative**: Native n8n performance, no custom execute() overhead

---

## Install

```bash
npm install @n8n-dev/n8n-nodes-c19qrserver
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-c19qrserver`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **c19qrserver API** → paste your API key
3. Drag the **c19qrserver** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

<details>
<summary><b>Authentication</b> (2 operations)</summary>

- Post Log in to get an API token
- Post Log out

</details>

<details>
<summary><b>Attendees Signins</b> (5 operations)</summary>

- Post Signin
- Delete a signin record
- Get Retrieve the information associated with a signin record
- Put Update a signin record
- Get signin info

</details>

<details>
<summary><b>Passwords</b> (3 operations)</summary>

- Post Used for changing your password
- Post Used for requesting a password reset code
- Post Used for resetting your password when you forgot it

</details>

<details>
<summary><b>Team Members</b> (4 operations)</summary>

- Post Create a user
- Delete a team member s user record
- Get Retrieve the information associated with a team member s user record
- Get Retrieve the information associated with all team members user records

</details>

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from c19qrserver docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official c19qrserver OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **c19qrserver** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the c19qrserver API updates, this node updates too.

---


## License

MIT © [kelvinzer0](https://github.com/n8n-code)

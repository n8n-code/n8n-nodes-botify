# @n8n-dev/n8n-nodes-botify

![botify Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-botify.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-botify)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing botify API integrations by hand.**

Every time you connect n8n to botify, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to botify took 5 minutes, not half a day?**

This node gives you **3+ resources** out of the box: **Project**, **Analysis**, **User**: with full CRUD operations, typed parameters, and zero manual configuration.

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
npm install @n8n-dev/n8n-nodes-botify
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-botify`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **botify API** → paste your API key
3. Drag the **botify** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

<details>
<summary><b>Project</b> (5 operations)</summary>

- Get List all analyses for a project
- Post Match and replace parts of a URL based on rules passed in POST data
- Get List all the project s saved filters each filter s name ID and filter value
- Get Retrieves a specific saved filter s name ID and filter value
- Post Project Query aggregator

</details>

<details>
<summary><b>Analysis</b> (20 operations)</summary>

- Get an Analysis detail
- Get Return global statistics for an analysis
- Get Return crawl statistics grouped by time frequency 1 min 5 mins or 60 min
- Get Return a list of 1000 latest URLs crawled all crawled URLs or only URLS with HTTP errors
- Get List of Orphan URLs
- Get inlinks percentiles
- Get Lost pagerank
- Get global information of the sitemaps found sitemaps indexes invalid sitemaps urls etc
- Get Sample list of URLs which were found in your sitemaps but outside of the
- Get Sample list of URLs which were found in your sitemaps within the project
- Get Top domains
- Get Top subddomains
- Post Executes a query and returns a paginated response
- Post Query aggregator
- Get s an Analysis datamodel
- Get A list of the CSV Exports requests and their current status
- Post Creates a new UrlExport object and starts a task that will export the results into a CSV
- Get Checks the status of an CSVUrlExportJob object
- Post Return most frequent segments suggested patterns in the previous version
- Get s the detail of an URL for an analysis

</details>

<details>
<summary><b>User</b> (1 operations)</summary>

- Get List all active projects for the user

</details>

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from botify docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official botify OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **botify** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the botify API updates, this node updates too.

---


## License

MIT © [kelvinzer0](https://github.com/n8n-code)

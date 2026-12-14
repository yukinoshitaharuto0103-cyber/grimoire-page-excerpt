# Grimoire Page Excerpt

A dependency-free TypeScript helper for chat apps that let a person share a selected piece of a webpage with a model. It comes from Grimoire's private-chat composer and runs independently of Grimoire, any model provider, or browser runtime.

It accepts an explicitly chosen excerpt, limits its length, reduces an optional source URL to its origin, and attaches the excerpt to one outgoing turn without modifying the original message list. It does **not** fetch URLs, inspect tabs, read cookies, retain the excerpt, or send it anywhere on its own.

## Run locally

Node.js 22.18 or newer; no installation or API key is needed.

```sh
npm test
npm run demo
```

## Usage

```ts
import {makeWebExcerpt, withWebExcerpt} from './src/index.ts';

const excerpt = makeWebExcerpt('The gallery is closed on Tuesdays.',
                               'https://example.org/gallery?session=not-shared');

const ordinaryMessages = [
  {role: 'system', content: 'Answer the user plainly.'},
  {role: 'user', content: 'When should we avoid going?'}
];

// Pass this new array to your existing provider for the current turn.
// Store ordinaryMessages, not the outgoing array.
const outgoing = withWebExcerpt(ordinaryMessages, excerpt);
```

Invalid, empty or over-limit input produces no excerpt. Invalid or non-HTTPS metadata is omitted; URL paths, query strings, and fragments are not included. The helper expects a leading system message and a user turn; otherwise it returns the input unchanged. The instruction appended to the system message is in Chinese, matching the current Grimoire integration.

## Integrating safely

- Call it only after the user reviews and confirms the selection. Do not automatically read the clipboard, scrape a tab, or substitute a URL fetch.
- Do not save the augmented request to a chat transcript, analytics, archive, or diary. Exclude the response from long-term logs/learning when it can repeat sensitive text.
- Third-party page text remains untrusted. The instruction is contextual guidance, not a security boundary; run this flow without tools unless your application separately authorizes their use.
- To retry after failure, ask the user to attach the original selection again. An ordinary retry should not silently omit the only source or re-collect it.

This repository contains only the excerpt helper, a local example, and tests. It does not contain the Grimoire app, authentication, remote deployment configuration, or character artwork. This is the initial public release of the extracted module; no usage or contributor counts are claimed.

Licensed under MIT. See [LICENSE](LICENSE).

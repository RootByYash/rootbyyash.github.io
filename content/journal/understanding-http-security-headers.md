## What headers can enforce

HTTP security headers let an origin communicate browser-side policies along with a response. They complement application authorization, output encoding, and secure transport. Pick policies based on the behavior your application actually needs.

| Header | What it controls | Example |
| --- | --- | --- |
| Strict-Transport-Security | Remembers an HTTPS-only policy after a valid HTTPS response | `max-age=86400` |
| Content-Security-Policy | Restricts resource loading and can control who embeds the page | `default-src 'self'; frame-ancestors 'none'` |
| X-Content-Type-Options | Prevents MIME sniffing for applicable script and style requests | `nosniff` |
| Referrer-Policy | Controls which referrer details are sent to destinations | `strict-origin-when-cross-origin` |

## Read a response in context

In browser developer tools, open the Network panel, reload an app you administer, and select the main document. Inspect the **response headers**, then check redirects and other relevant responses separately. A document's policy can differ from the policy on a redirect or an error page.

```http
Content-Security-Policy: default-src 'self'; frame-ancestors 'none'
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
```

### Test policy changes

A `Content-Security-Policy-Report-Only` header lets you observe violations before enforcing a policy. Check the browser console and confirm that legitimate resources load. Set HSTS only after confirming HTTPS is reliable. An initial connection is covered by a cached policy or preload entry, when present.

## References

- [MDN HTTP headers reference](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers)
- [W3C Content Security Policy](https://www.w3.org/TR/CSP/)

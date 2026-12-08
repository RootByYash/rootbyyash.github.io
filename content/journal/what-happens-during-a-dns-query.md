## Start at the client

An application asks for an address record such as **A** for IPv4 or **AAAA** for IPv6. The browser or operating system may already have an answer. A cache miss usually reaches a configured recursive resolver, which can also answer from its own cache.

## Follow the delegation

If it lacks a cached answer and is doing its own recursion, the resolver follows referrals:

1. A root server can refer it to the servers for a top-level domain.
2. A top-level domain server can refer it to the domain's authoritative servers.
3. An authoritative server can return the requested record, an alias, or a negative answer.

A CNAME can require another lookup. Positive answers are cached according to their time to live (TTL), subject to resolver policy. Negative results can also be cached. A resolver can also forward queries to another resolver.

### Observe the returned records

With BIND's `dig` installed, query the reserved example domain and read the answer and server lines. The command shows the resolver response and does not show every upstream lookup the resolver may have performed.

```sh
dig example.com A
dig example.com AAAA
```

DNSSEC can authenticate signed DNS data for a validating resolver. Encrypted transports such as DNS over HTTPS protect the connection between the client and its chosen resolver.

## References

- [RFC 1034: Domain Names Concepts and Facilities](https://www.rfc-editor.org/rfc/rfc1034)
- [RFC 4033: DNS Security Introduction and Requirements](https://www.rfc-editor.org/rfc/rfc4033)

## Goal

Put three offline practice notes in chronological order: Library, Market and Station. The labels represent stages in a sample timeline. Preserve each note alongside its sequence number so a reader can reproduce the order.

| Sequence | Landmark | Role |
| --- | --- | --- |
| 1 | Library | Starting observation |
| 2 | Market | Intermediate observation |
| 3 | Station | Final observation |

## Review the output

```python
route = ["Library", "Market", "Station"]
print(" > ".join(route))
```

The result is `Library > Market > Station`. For actual investigation timelines, preserve source timestamps and time zones. Record any normalization separately, and flag records whose order is uncertain.

## References

- [Python string methods](https://docs.python.org/3/library/stdtypes.html#str.join)

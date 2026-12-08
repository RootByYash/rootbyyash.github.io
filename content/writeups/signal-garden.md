## Goal

A training dashboard receives three synthetic labels: `harbor`, `lantern` and `meadow`. The display should render them consistently while preserving the original records for later analysis.

## Display check

```javascript
const labels = ["harbor", "lantern", "meadow"];
const displayLabels = labels.map((label) => label.toUpperCase());
console.log(displayLabels.join(", "));
```

Expected display: **HARBOR, LANTERN, MEADOW**. Check both the output and the source array. Formatting should stay in the presentation layer so filters and exports can still use the original values.

## References

- [MDN Array.prototype.map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map)

# Harbor Supply orders

A small demo storefront page used to show MergeDelta on real pull requests.

```
npm ci
npm run build
```

With `mergedelta.budgets.json`, MergeDelta flags pull requests that increase the compressed JavaScript and CSS bundle by more than 20 KiB. The budget is advisory: it doesn't block a merge.

<!-- Temporary MergeDelta v1.13.0 scan verification -->

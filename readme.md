
## Browser-based performance test

// Runs with k6's browser module (real Chromium instances), 10 iterations/sec,
// backed by a pool of virtual users.

### Install k6 (with browser support built in, v0.43+):
```
macOS:   brew install k6
Linux:   see https://k6.io/docs/get-started/installation/
Windows: choco install k6
```

### Run Tests:
```
[ headless ]
k6 run login_load_test.js

[ headed ]
K6_BROWSER_HEADLESS=false k6 run login_load_test.js
```
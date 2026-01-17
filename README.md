# Dynamic JSON Config Editor

A schema-agnostic configuration editor built with **React + TypeScript** that dynamically renders and edits **any JSON structure** without hardcoding fields.

The UI adapts automatically to nested objects, arrays, and primitive values, simulating a real-world backend-driven configuration system.

---

## Features

- Recursive rendering of unknown JSON structures
- Supports nested objects and arrays
- Editable fields for string, number, and boolean values
- Collapsible sections for better readability
- Read-only vs editable mode
- Displays full JSON path for each field  
  (e.g. `service.retryPolicy.backoff.maxDelayMs`)
- Preserves original JSON structure on updates

---

##  Tech Stack

- React
- TypeScript
- Vite
- Plain CSS

No UI libraries or form frameworks were used to keep the logic explicit.



##  Getting Started

### Install dependencies
bash
npm install


### Start the development server
npm run dev


### Open in browser:
http://localhost:5173


### How the Configuration Works
The application loads its configuration at runtime from:
public/config.json


## Testing with Different JSON Configurations
To test with a different configuration:
- Open public/config.json
- Replace it with any valid JSON
- Refresh the browser
- No code changes or redeploys are required.

##  Submit Behavior
- Clicking Submit logs the final updated JSON to the browser console
- The structure of the original JSON is preserved exactly


## Design Decisions
- A single recursive renderer is used to handle all JSON shapes
- Updates are applied immutably using path-based traversal
- No schema assumptions are made
- UI is intentionally minimal , focus is on data handling and correctness
# Tool Library Shelf Label Layout

Fit multiline labels to a configurable sheet and preview their print-safe spacing and alignment.

[Open the browser app](https://surfingcoder.com/apps/tool-library-shelf-label-layout/)

![Capture of the running app](docs/demo.webp)

Use one label per line and separate its title and additional lines with a vertical bar. The SVG is sized in millimetres. Print it at actual size and confirm your printer's margins with a proof.

Enter the number of occupied positions to skip when reusing a partially printed first sheet. Subsequent sheets start at the first position.

## Run and verify

Run `python -m http.server 8000` from this directory and open [localhost:8000](http://localhost:8000/). No JavaScript dependencies or accounts are required.

Run `node --test` with Node.js 22 or newer to verify the model.

## Label stock planner

Compare paper formats, margins and skipped slots before printing sheets.

Use **Save reading** below the workspace to record up to six results per tab. Name each run, filter unchanged rows or move the last column to the front as a new baseline. Deltas use rounded display values with matching units. Download the full table as an offline HTML report before leaving the page. The report contains your saved text and numbers, so check the contents before sharing. Reloading clears the in-memory notebook.

![Comparison of two readings](docs/notebook.webp)

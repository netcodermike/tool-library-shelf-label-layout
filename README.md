# Tool Library Shelf Label Layout

Fit multiline labels to a configurable sheet and preview their print-safe spacing and alignment.

[Open the browser app](https://surfingcoder.com/apps/tool-library-shelf-label-layout/)

![Capture of the running app](docs/demo.webp)

Use one label per line and separate its title and additional lines with a vertical bar. The SVG is sized in millimetres. Print it at actual size and confirm your printer's margins with a proof.

Enter the number of occupied positions to skip when reusing a partially printed first sheet. Subsequent sheets start at the first position.

## Run and verify

Run `python -m http.server 8000` from this directory and open [localhost:8000](http://localhost:8000/). No JavaScript dependencies or accounts are required.

Run `node --test` with Node.js 22 or newer to verify the model.

# Checks: models, datasets and tools, tried for real

## Models and datasets

Runs on Kaggle as private notebooks, under their own names. **Models and datasets only**: Kaggle's
[acceptable use](https://www.kaggle.com/aup) bars "activity unrelated to ML data science", so GitHub projects are never
tested there. Its [terms](https://www.kaggle.com/terms) also ask for personal, non-commercial use: keep ads off the
results page. The owner knows a risk to the Kaggle account remains.

**What is picked** (`run.py pick`, set before any result was seen): the first 10 of each (then the next 20 not yet tested) in Nextfit's own order that are
open without a request and fit.
- Models: text generation, transformers, at most 5B parameters, not GGUF files, not a draft model for another one.
- Datasets: at most 3 GB and 1,000 files.

**What is measured**
- Models: loads with plain transformers or only with its own code, download size, load time, GPU memory, tokens a second,
  and five fixed questions (a sum, a fact, JSON, an exact reply, Arabic).
- Models that fail to load, or make no sense, on the newest transformers get a second pass set up as their authors say
  (`authors.json`: the version on their page, else in their config, else the newest on the day they came out). Both lines
  stay in the results and the later one counts. On 2026-12-08 this changed the verdict of five models out of ten. Two did
  not load on 5.27. Three loaded and wrote nonsense: since 5.24 transformers hands a model its memory under a new name,
  and models with their own code lose it (huggingface/transformers#51698).
- The Arabic question asks why the sky is blue. The automatic mark only sees that the answer is Arabic; whether it makes
  sense and is true is marked by hand ("answers" in `tested/notes.json`).
- Datasets: opens or not, time to the first row, rows, exact duplicates (id columns ignored), empty cells, and rows of
  the other splits that are also in train.

**How to run**: `python run.py run datasets` or `run models`, then `again models` (live sessions; saved runs stayed queued for 5 hours on
2026-12-08). Read the results, confirm anything surprising from the raw files (`recount.py` does it for the first ones),
copy `out/<kind>/results.jsonl` to `tested/<kind>.jsonl` and write what you confirmed into `tested/notes.json`.
The automatic checks alone missed all three surprises of the first ten datasets: the hand check is part of the test.

## Tools

`python checks/tools_check.py` installs popular GitHub tools on your own computer, never on Kaggle, so their pages may carry
ads. It needs Docker and nothing else. With no names it runs every recipe that has no result yet; `tools_check.py rich duckdb`
runs those again, and the later line counts.

- **What is picked**: well-known tools in the catalog whose main job can be tried in under a minute from the package their
  README installs (PyPI or npm), with no key, GPU, browser or internet. Each has a recipe in `recipes.py`: three small jobs
  and the text the answer must contain, written before the first run. A tool that fails stays listed.
- **What is measured**: size, how many packages come along, the known security advisories for exactly those
  versions (osv.dev), and the three jobs, run after the network is cut. The install time is
  kept in the raw results but not shown: it changed fourfold between two runs, with the connection.
- **The box**: a fresh container for each tool, without root, folders or variables of this computer, with capped memory,
  processors and processes, removed afterwards. While a tool installs it can reach the internet.
- A job that fails may be the recipe's fault. Read the output in `tested/tools.jsonl` before publishing it.

# ReproLab demo script (target 2:55, limit 3:00)

Spec: `.kiro/specs/03-local-product`, task 13.2, Requirements 22.1 and 22.2.

## Status of the video

**A video was produced on 2026-12-02 and uploaded to YouTube on 2026-12-03.** The link is in `README.md` and `docs/devpost-checklist.md` (this file names no external URL).

How it was made, and how it differs from the plan below:

- **Footage is real.** Playwright drove the running `apps/local` in Chrome (1440x810 viewport, device scale 4/3, so 1920x1080 frames) on this machine with Docker and the built images. Each clip is a screen capture; a cursor overlay was added so clicks are visible. No page text, state or number was edited.
- **Composed in HyperFrames.** Push-ins, outline rings and short captions are drawn over the footage. The opening two scenes and the "same bytes" and Kiro scenes are drawn graphics. Every value in them comes from the repository: engine names and versions from the Home page, build requirements from `infra/*/Dockerfile`, the SHA-256 from `docs/evidence/local-product/m2-coin-run.json`.
- **Narration is synthesized** (Gemini TTS), not a person's voice. Music was generated with Lyria. Sound effects are CC0 (from Openverse) or under the Pixabay licence, so none needs attribution. One Openverse file turned out to be a spoken recording of the words "soft pop" and was replaced before upload.
- **Length 2:33**, not 2:55. The order differs from the segment table: problem, purpose, Home, mistake caught, Coin run, files and manifest, the matching hash, syntax-error run, nine engines (PyMC 2 fixture run), assistant, Kiro, Seeds and limits, end card.
- **New claim shown, checked first:** the chain 1 CODA file from a new Coin run on 2026-12-02 has SHA-256 `61cf508305c691626bdda15f5a48502691c2491d8a1871b10464957886749220`, the same as the run recorded on 2026-11-14. Checked by downloading the file from two new runs and hashing it with `sha256sum`. Same image, same model, same seed; this is not a claim about other machines.
- **Assistant.** It was enabled (Gemini). The video shows a cited answer and a declined validity question. A wrong answer seen in the same session is not shown; see `docs/evidence/local-product/assistant-demo-check-2026-12-02.md`.

The narration used:

> Years of published research were computed with tools that are now hard to even install on a modern computer. And when the tool stops running, nobody can check the analysis.
>
> ReproLab brings those tools back to life. It runs each original engine, unchanged, in a locked-down container built for today's machines. It records exactly what ran. And an AI assistant explains the logs.
>
> Here it is, running OpenBUGS 3.2.3 on this computer. Nothing is uploaded, and nothing is hosted.
>
> Mistakes are caught before any container starts. Set samples to zero, and the page explains the problem in plain English.
>
> Now a real run. The coin example: seven successes in ten flips, so the exact answer is known. Each engine step lights up only when its line appears in the log.
>
> Everything here comes from the engine. The real log. Every output file, with its size and SHA-256 checksum. A manifest of the settings and the image. And the samples, plotted against the exact answer.
>
> On November fourteenth, this run wrote a file with this checksum. Today: same model, same seed. The same bytes.
>
> Failures stay failures. This model is missing a bracket. OpenBUGS exits normally anyway, so ReproLab reads the log, and reports the engine's own error line.
>
> OpenBUGS is one of nine engines. PyMC 2, Theano, Caffe, Chainer, QIIME 1, TopHat 2, Cufflinks and NiftyNet each get their own image. Here, PyMC 2 passes its fixture check.
>
> The AI assistant answers only from cited documentation. And it refuses to say whether a result is valid.
>
> We built it in Kiro. Seven specs, six steering files, and no task was ticked until its evidence file existed.
>
> It also says what it cannot do. Our Seeds comparison against published values failed, and it is reported as failed.
>
> ReproLab. Old analyses. Original engines. Honest records.

"Nothing is uploaded" refers to ReproLab itself; the optional assistant sends questions to the provider you configure (see the README).

The plan below is kept as written.

The recording must be a real screen capture of the running local product (`apps/local`). Use no mock-ups, no staged output and no edited result numbers. Cut only dead time. If a take shows something different from the narration below, change the narration, not the footage.

## Segment table

Segment times use the `[mm:ss-mm:ss]` format and run back to back. Duration is the end minus the start.

| Segment | Time | Seconds | Page |
|---|---|---|---|
| 1. What it is | [00:00-00:20] | 20 | Home |
| 2. A mistake is explained | [00:20-00:40] | 20 | Run |
| 3. A real coin run | [00:40-01:10] | 30 | Run, then Results |
| 4. Files, hashes, manifest | [01:10-01:40] | 30 | Results |
| 5. A failed model is a failure | [01:40-02:05] | 25 | Run, then Results |
| 6. The assistant, as it really is | [02:05-02:25] | 20 | Results |
| 7. Seeds and limits | [02:25-02:55] | 30 | Limitations |

Total: 175 seconds (2:55). The 5 seconds left under the 3:00 limit are slack for page loads.

Narration pace is about 2.3 words per second. Read the narration aloud once with a timer before recording.

## Segments

### [00:00-00:20] 1. What it is

On screen: Home page. The heading "Run an old analysis with its original engine, on this computer", the header line "Runs on your machine only. Not a hosted service.", and the specimen case closing over the recorded Coin hash. (Spec 05 changed the heading; it was "ReproLab local", which is now the line above it.)

> **Narration:** ReproLab runs the OpenBUGS command-line workflow on your own computer. It uses the original engine inside a locked-down Docker container and shows you the real log and output files. It runs only on this machine. It is not a hosted service.

### [00:20-00:40] 2. A mistake is explained

On screen: Run page. Set Samples to 0 and press "Check and run". Show the error summary.

> **Narration:** First, a mistake. I set samples to zero and press Check and run. Before any container starts, the page explains the problem in plain English: Samples must be from 1 to 50000, but it is 0.

### [00:40-01:10] 3. A real coin run

On screen: Run page. Choose "Coin (ReproLab example, known answer)", set Samples back to a valid value (the demo loads its own), press "Check and run". Results page shows the state change from running to `succeeded`.

> **Narration:** Now a real run. This coin model is ReproLab's own toy example: seven successes in ten flips, so the exact answer is known. I press Check and run. OpenBUGS runs in the container, and the state reads succeeded after a couple of seconds.

### [01:10-01:40] 4. Files, hashes, manifest

On screen: Results page. Scroll to the engine log, the output files table (file, size, SHA-256), the "Download manifest.json" button, and the summary table with its label.

> **Narration:** Every value comes from the engine log or its output files. Each file has a size and a SHA-256 checksum, and the manifest records the settings, engine version and hashes. The summary table is computed by ReproLab from the samples, and it is labelled that way. A finished run is not a scientific finding.

### [01:40-02:05] 5. A failed model is a failure

On screen: Run page. Choose "Coin with a deliberate syntax error", press "Check and run". Results page shows state `engine_error`, the reason, and the box "First engine error line in the log".

> **Narration:** Failures are reported as failures. This model has a deliberate syntax error. The state is engine error, and the reason is the engine's own line from the log, shown here. Success is never guessed from an exit code.

### [02:05-02:25] 6. The assistant, as it really is

On screen: Assistant panel on the Results page. Show whichever state the recording machine has (see the fallback in `shot-list.md`).

> **Narration (assistant switched off):** There is an optional assistant. On this machine it is switched off, and the page says why. No language model is bundled. When you enable one, it answers only from cited passages, and it declines questions about whether a result is valid.

> **Narration (assistant enabled):** There is an optional assistant, and here it is enabled with a local model. Answers must cite a retrieved passage, and it declines questions about validity. In our one real test with a small model, the answer quality was weak, so always check the citations.

Record only one of the two versions, the one that matches the screen.

### [02:25-02:55] 7. Seeds and limits

On screen: Limitations page. Show the "Seeds" paragraph and the engine description.

> **Narration:** One last honest point. The Seeds example is historical. Our pre-declared comparison against the published values failed, and we report it as failed. Do not read a Seeds run as a reproduction. ReproLab uses OpenBUGS as its original engine, and the app records the real engine logs and output files.

## What NOT to claim

- Do not say a video is uploaded or published unless it is. The one described above was uploaded to YouTube on 2026-12-03.
- Do not say Seeds reproduced the published values. The pre-declared comparison FAILED for all five monitored nodes. The chain-1 comparison was decided after seeing results (post hoc) and must not be presented as a pass.
- Do not call any run a scientific finding, a validated result or proof of convergence. The tool computes no convergence diagnostics.
- Do not say the assistant is always on, accurate or an analyst. It is off unless configured, and its one real test gave a weak answer.
- Do not say there is a hosted site, a public runner or a live demo URL. There is none.
- Do not say the MIT licence covers OpenBUGS, its examples or its documentation. It covers ReproLab code only.
- Do not read the coin run time as a performance claim. It depends on the machine.
- Do not show the OpenBUGS tarball, upstream Seeds files or any key, token or personal path on screen.

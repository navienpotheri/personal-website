// DRAFT. Written from the author's experiment notes; not yet reviewed by the author.
export const weightsBody: string[] = [
  "MIT CSAIL researchers reported that a language model can read a network's weights and write new ones, without gradient training. If that holds up, it points toward a route to adaptation: an agent repairs a model on the fly instead of retraining it. We tested whether the result holds beyond the original setup.",
  "Setup. We kept the authors' prompt, network, and environment unchanged, then ran the same prompt across Anthropic and OpenAI models. The network controls a simulated car. The car has to back up, drive over a ramp and a red strip, and reach a blue box. The trained network never gets there. The model gets one reply and no feedback. We apply its edits and run the car 1,024 times. Success means the car reaches the blue box.",
  "Validation. Before we tested new edits, the replay harness reproduced the trained network's result (0 of 1,024) and the authors' published repair (1,024 of 1,024).",
  "Results. Haiku and Opus each wrote a two-statement fix. Both failed. Sonnet succeeded only by rewriting about half of its weights, which looks more like a workaround than a repair. GPT-6 Astra succeeded in one sample and failed in another, and the second sample used a different reasoning setting.",
  "What this shows. One-shot weight edits are possible, but not reliable. Whether they work depends on the model, the provider, and the sample. With this few attempts, we can't rank the models.",
  "What it doesn't show. It doesn't show zero-shot learning, cross-domain generalization, or runtime adaptation. Those need edits that work on environments the method never saw, across several seeds. This test covers one environment.",
  "Why it matters. If the method becomes reliable, agents could adapt through targeted weight edits instead of full retraining. That is the next experiment: held-out environments, several seeds, and larger models.",
  "Disclosure: an LLM helped run the experiment and draft this write-up.",
]

# RxInfer Website

This is a implementation of the [RxInfer website](https://rxinfer.com) using Next.js.

## Site development

First, install dependencies:

```bash
pnpm install
```

Then, run the development server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Landing animation

The interactive hero animation (probabilistic model → factor graph → message passing → active
inference) lives in `app/components/storyGraph/`. It is a JavaScript/canvas adaptation of the
BIASlab introduction animation originally designed and written (in Python) by Wouter Kouw.
`geometry.ts` holds the graph layout (transposed on phones), `choreography.ts` the reversible
transitions and looping message-passing / active-inference timelines, and `draw.ts` the
rendering. Math is typeset with KaTeX at build time.

## Hello World animation

The section "Hello World with RxInfer" shows how the code of a model becomes a picture, in
`app/components/helloModel/`. `content.ts` holds the code, the steps, and the labels. The labels and the
error are the output of RxInfer 6.4 for this model. `ModelPicture.tsx` draws the picture in the style of
`visualize_model`, and `HelloModel.tsx` plays the steps. If the example changes, run it in Julia and
copy the new labels and the new error.

## Site deployment

The site is deployed automatically when a PR is merged into `main`.

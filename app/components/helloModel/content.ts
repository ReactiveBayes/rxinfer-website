// The example of the "Hello World" section. The labels, the posteriors and the error are the output of
// RxInfer 6.4 for this model, with `y = 4.0 .+ 0.5 .* randn(Xoshiro(1), 100)`.

export const MODEL_CODE = `using RxInfer
@model function sensor(y)
    μ ~ Normal(mean = 0.0, variance = 100.0)
    τ ~ Gamma(shape = 1.0, rate = 1.0)
    for i in eachindex(y)
        y[i] ~ Normal(mean = μ, precision = τ)
    end
end`;

export const FULL_CODE = `${MODEL_CODE}

factorized = @constraints begin
    q(μ, τ) = q(μ)q(τ)
end

result = infer(
    model = sensor(),
    data = (y = measurements,),
    constraints = factorized,
    initialization = FromPriors(),
    iterations = 5
)`;

export const ERROR_CODE = `${MODEL_CODE}

result = infer(
    model = sensor(),
    data = (y = measurements,)
)`;

export interface Step {
    title: string;
    caption: string;
    code: string;
    /** Lines of `code` that belong to this step; the other lines are dimmed. */
    block: [number, number];
    /** The highlighted line at each beat of the animation. */
    beats: number[];
    /** Milliseconds between two beats. */
    pace: number;
}

export const STEPS: Step[] = [
    {
        title: 'Model',
        caption: 'Each ~ statement adds a node to the graph. visualize_model draws the graph, with one box for all steps of a loop.',
        code: FULL_CODE,
        block: [1, 8],
        beats: [3, 4, 5, 6],
        pace: 1100,
    },
    {
        title: 'Constraints',
        caption: 'The constraints make μ and τ independent in the posterior. In the picture, each has its own area, and a cut marks where they separate.',
        code: FULL_CODE,
        block: [10, 12],
        beats: [10, 11, 11],
        pace: 1100,
    },
    {
        title: 'Inference',
        caption: 'infer passes messages along the edges. The 100 measurements come from a normal distribution with mean 4 and precision 4.',
        code: FULL_CODE,
        block: [14, 20],
        beats: [14, 19, 19, 19, 19],
        pace: 1500,
    },
    {
        title: 'Errors',
        caption: 'Without the constraints, this model has no closed-form posterior. The error names the statement and gives the missing arguments.',
        code: ERROR_CODE,
        block: [1, 13],
        beats: [10, 6, 6],
        pace: 1100,
    },
];

/** Posterior mean and standard deviation after each iteration. */
export const ITERATIONS = [
    { mu: { mean: 3.9689, std: 1.0621 }, tau: { mean: 0.00876, std: 0.00123 } },
    { mu: { mean: 4.0136, std: 0.1168 }, tau: { mean: 0.7326, std: 0.1026 } },
    { mu: { mean: 4.0141, std: 0.052 }, tau: { mean: 3.6978, std: 0.5178 } },
    { mu: { mean: 4.0141, std: 0.051 }, tau: { mean: 3.8506, std: 0.5392 } },
    { mu: { mean: 4.0141, std: 0.0509 }, tau: { mean: 3.8522, std: 0.5394 } },
];

export type Part = 'mu' | 'tau' | 'loop' | 'y';

/** The part of the picture that each line of the model creates. */
export const LINE_PARTS: Record<number, Part> = { 3: 'mu', 4: 'tau', 5: 'loop', 6: 'y' };
export const PART_LINES: Record<Part, number> = { mu: 3, tau: 4, loop: 5, y: 6 };

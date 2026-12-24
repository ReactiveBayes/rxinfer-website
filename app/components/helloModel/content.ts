// The example of the "Hello World" section. The labels and the error are the output of RxInfer 6.4
// for this model with 100 observations.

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
    /** The lines of `code` that this step is about. */
    lines: number[];
}

export const STEPS: Step[] = [
    {
        title: 'Model',
        caption: 'Write the model as code. RxInfer turns it into a graph, with one box for the whole loop.',
        code: MODEL_CODE,
        lines: [],
    },
    {
        title: 'Constraints',
        caption: 'The constraints make μ and τ independent in the posterior. Each has its own area, and a cut marks where they separate.',
        code: FULL_CODE,
        lines: [10, 11, 12],
    },
    {
        title: 'Errors',
        caption: 'Without the constraints, inference fails. The error shows the line that causes it and suggests a fix.',
        code: ERROR_CODE,
        lines: [6],
    },
];

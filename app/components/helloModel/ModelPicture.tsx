'use client'

// The picture of the example model, in the style of `visualize_model` of RxInfer.

const MU = '#0a5cff';
const TAU = '#e6261f';
const LOOP = '#8250df';
const EDGE = '#6e7781';
const MONO = 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';

const EDGES = {
    priorMu: 'M110,54 C110,94 170,86 170,126',
    priorTau: 'M370,54 C370,94 310,86 310,126',
    muY: 'M170,166 C170,206 215,198 215,244',
    tauY: 'M310,166 C310,206 265,198 265,244',
    y: 'M240,282 L240,340',
};

interface Props {
    step: number;
    animate: boolean;
}

export default function ModelPicture({ step, animate }: Props) {
    const constrained = step === 1;
    const failed = step === 2;

    const fade = (on: boolean): React.CSSProperties => ({ opacity: on ? 1 : 0, transition: animate ? 'opacity .5s' : 'none' });

    // A gray edge, with its colored version on top when the constraints apply
    const edge = (d: string, color: string, separated: boolean) => (
        <>
            <path d={d} fill="none" stroke={EDGE} strokeWidth={1.4} markerEnd="url(#hello-edge)" style={fade(!constrained)} />
            <path d={d} fill="none" stroke={color} strokeWidth={2.4} strokeDasharray={separated ? '7 5' : undefined}
                markerEnd={`url(#hello-${color.slice(1)})`} style={fade(constrained)} />
        </>
    );

    const factor = (cx: number, cy: number, w: number, name: string, constants?: string, error = false) => {
        const h = constants ? 46 : 34;
        return (
            <g>
                <rect x={cx - w / 2} y={cy - h / 2} width={w} height={h} rx={5} fill={error ? '#ffebe9' : '#ddf4ff'} stroke={error ? '#cf222e' : '#0969da'}
                    strokeWidth={error ? 2 : 1.2} style={{ transition: 'fill .3s, stroke .3s' }} />
                <text x={cx} y={constants ? cy - 3 : cy + 4} textAnchor="middle" fontSize={12.5} fill="#1f2328">{name}</text>
                {constants && <text x={cx} y={cy + 13} textAnchor="middle" fontSize={11} fill="#57606a">{constants}</text>}
            </g>
        );
    };

    const variable = (cx: number, name: string, color: string) => (
        <g>
            <rect x={cx - 38} y={114} width={76} height={64} rx={30} fill={color} fillOpacity={0.18} style={fade(constrained)} />
            <rect x={cx - 24} y={130} width={48} height={32} rx={16} fill="#fff" stroke={constrained ? color : '#57606a'} strokeWidth={constrained ? 2.2 : 1.3}
                style={{ transition: 'stroke .4s' }} />
            <text x={cx} y={151} textAnchor="middle" fontSize={14} fill="#1f2328">{name}</text>
        </g>
    );

    const marker = (id: string, color: string, size: number) => (
        <marker id={id} viewBox="0 0 8 8" refX="7" refY="4" markerWidth={size} markerHeight={size} orient="auto">
            <path d="M0,0L8,4L0,8z" fill={color} />
        </marker>
    );

    return (
        <svg viewBox="0 0 480 452" className="h-auto w-full" fontFamily={MONO} role="img"
            aria-label="The graph of the model: a normal prior for μ, a gamma prior for τ, and a loop with 100 observations y[i] that depend on both">
            <defs>
                {marker('hello-edge', EDGE, 6)}
                {marker(`hello-${MU.slice(1)}`, MU, 3.6)}
                {marker(`hello-${TAU.slice(1)}`, TAU, 3.6)}
            </defs>

            <rect x={130} y={216} width={220} height={226} rx={9} fill={LOOP} fillOpacity={0.05} stroke={LOOP} strokeOpacity={0.5} />
            <text x={140} y={433} fontSize={11} fill={LOOP}>for i in eachindex(y) × 100</text>

            {factor(110, 31, 168, 'NormalMeanVariance', 'μ = 0.0, v = 100.0')}
            {edge(EDGES.priorMu, MU, false)}
            {variable(170, 'μ', MU)}

            {factor(370, 31, 148, 'GammaShapeRate', 'α = 1.0, β = 1.0')}
            {edge(EDGES.priorTau, TAU, false)}
            {variable(310, 'τ', TAU)}

            {edge(EDGES.muY, MU, true)}
            {edge(EDGES.tauY, TAU, true)}
            <g style={fade(constrained)} strokeLinecap="round">
                <path d="M187,210 L198,195.5" stroke="#fff" strokeWidth={8} />
                <path d="M187,210 L198,195.5" stroke={MU} strokeWidth={3} />
                <path d="M293,210 L282,195.5" stroke="#fff" strokeWidth={8} />
                <path d="M293,210 L282,195.5" stroke={TAU} strokeWidth={3} />
            </g>

            {factor(240, 265, 172, 'NormalMeanPrecision', undefined, failed)}
            <path d={EDGES.y} fill="none" stroke={EDGE} strokeWidth={1.4} markerEnd="url(#hello-edge)" />
            <rect x={196} y={341} width={88} height={48} rx={24} fill="#d0d7de" stroke="#1f2328" strokeWidth={1.2} />
            <text x={240} y={362} textAnchor="middle" fontSize={13} fill="#1f2328">y[i]</text>
            <text x={240} y={378} textAnchor="middle" fontSize={10.5} fill="#57606a">y[1:100]</text>
            <g style={fade(failed)}>
                <circle cx={326} cy={248} r={10} fill="#cf222e" stroke="#fff" strokeWidth={2} />
                <text x={326} y={252.5} textAnchor="middle" fontSize={13} fontWeight={700} fill="#fff">!</text>
            </g>
        </svg>
    );
}

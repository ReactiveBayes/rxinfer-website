'use client'

import { useEffect, useRef, useState } from 'react';
import { ITERATIONS, Part } from './content';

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

type Curve = { mean: number; std: number };

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

// Moves a mean and a standard deviation to their next values in half a second.
function useTween(target: Curve, animate: boolean): Curve {
    const [value, setValue] = useState(target);
    const current = useRef(target);
    const { mean, std } = target;
    useEffect(() => {
        const from = current.current;
        const start = performance.now();
        let raf = 0;
        const tick = (now: number) => {
            const t = animate ? Math.min(1, (now - start) / 500) : 1;
            const k = 1 - (1 - t) ** 3;
            // the standard deviation changes by factors of ten, so it moves on a log scale
            const next = { mean: lerp(from.mean, mean, k), std: Math.exp(lerp(Math.log(from.std), Math.log(std), k)) };
            current.current = next;
            setValue(next);
            if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, [mean, std, animate]);
    return value;
}

// A density scaled to the height of the plot. `gamma` selects the family by its mean and standard deviation.
function densityPath({ mean, std }: Curve, [lo, hi]: [number, number], w: number, h: number, gamma: boolean) {
    const shape = (mean / std) ** 2, scale = std ** 2 / mean, mode = (shape - 1) * scale;
    const f = (x: number) => gamma
        ? (x <= 0 ? 0 : Math.exp((shape - 1) * Math.log(x / mode) - (x - mode) / scale))
        : Math.exp(-0.5 * ((x - mean) / std) ** 2);
    const xs = Array.from({ length: 121 }, (_, i) => lerp(lo, hi, i / 120));
    // a narrow peak can fall between two points of the grid
    const peak = gamma ? mode : mean;
    for (let d = -4; d <= 4; d += 0.5) xs.push(peak + d * std);
    const points = xs.filter(x => x >= lo && x <= hi).sort((a, b) => a - b)
        .map(x => `${(((x - lo) / (hi - lo)) * w).toFixed(2)},${(h - f(x) * h).toFixed(2)}`);
    return `M0,${h} L${points.join(' L')} L${w},${h} Z`;
}

function Posterior({ x, y, color, name, range, curve, gamma = false, visible, animate }: {
    x: number; y: number; color: string; name: string; range: [number, number]; curve: Curve;
    gamma?: boolean; visible: boolean; animate: boolean;
}) {
    const w = 104, h = 44;
    const shown = useTween(curve, animate);
    return (
        <g transform={`translate(${x},${y})`} style={{ opacity: visible ? 1 : 0, transition: 'opacity .4s' }}>
            <path d={densityPath(shown, range, w, h, gamma)} fill={color} fillOpacity={0.18} stroke={color} strokeWidth={1.5} strokeLinejoin="round" />
            <line x1={0} x2={w} y1={h} y2={h} stroke="#d0d7de" />
            <text x={0} y={h + 12} fontSize={9.5} fill="#8b949e">{range[0]}</text>
            <text x={w} y={h + 12} fontSize={9.5} fill="#8b949e" textAnchor="end">{range[1]}</text>
            <text x={w / 2} y={h + 27} fontSize={11} fill={color} textAnchor="middle" fontWeight={600}>
                {name} = {curve.mean.toFixed(2)} ± {curve.std.toFixed(2)}
            </text>
        </g>
    );
}

interface Props {
    step: number;
    beat: number;
    hot: Part | null;
    onHover: (part: Part | null) => void;
    animate: boolean;
}

export default function ModelPicture({ step, beat, hot, onHover, animate }: Props) {
    // how much of the model is drawn: one part for each beat of the first step
    const built = step === 0 ? beat : 3;
    const colored = step === 1 ? beat >= 1 : step === 2;
    const cut = step === 1 ? beat >= 2 : step === 2;
    const inferring = step === 2;
    const failed = step === 3 && beat >= 1;
    const iteration = inferring ? beat : 0;

    const has = (n: number) => built >= n;
    const fade = (on: boolean, delay = 0): React.CSSProperties => ({
        opacity: on ? 1 : 0,
        transition: animate ? `opacity .45s ease ${on ? delay : 0}s` : 'none',
    });
    const dim = (part: Part): React.CSSProperties => ({ opacity: hot && hot !== part ? 0.25 : 1, transition: 'opacity .2s' });
    const part = (p: Part) => ({ style: dim(p), onPointerEnter: () => onHover(p), onPointerLeave: () => onHover(null) });

    // A gray edge that draws itself, with its colored version on top once the constraints apply
    const edge = (d: string, on: boolean, color: string, separated: boolean, delay = 0.25) => (
        <>
            <path d={d} fill="none" stroke={EDGE} strokeWidth={1.4} pathLength={1} strokeDasharray={1}
                style={{ strokeDashoffset: on ? 0 : 1, opacity: colored ? 0 : 1, transition: animate ? `stroke-dashoffset .5s ease ${on ? delay : 0}s, opacity .4s` : 'none' }} />
            <path d={d} fill="none" stroke={color} strokeWidth={2.4} strokeDasharray={separated && cut ? '7 5' : undefined}
                markerEnd={`url(#hello-${color.slice(1)})`} style={fade(on && colored)} />
            <path d={d} fill="none" stroke="transparent" strokeWidth={1.4} markerEnd="url(#hello-edge)" style={fade(on && !colored, delay + 0.4)} />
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
            <rect x={cx - 38} y={114} width={76} height={64} rx={30} fill={color} style={{ ...fade(colored), opacity: colored ? 0.18 : 0 }} />
            <rect x={cx - 24} y={130} width={48} height={32} rx={16} fill="#fff" stroke={colored ? color : '#57606a'} strokeWidth={colored ? 2.2 : 1.3}
                style={{ transition: 'stroke .4s' }} />
            <text x={cx} y={151} textAnchor="middle" fontSize={14} fill="#1f2328">{name}</text>
        </g>
    );

    const marker = (id: string, color: string, size: number) => (
        <marker id={id} viewBox="0 0 8 8" refX="7" refY="4" markerWidth={size} markerHeight={size} orient="auto">
            <path d="M0,0L8,4L0,8z" fill={color} />
        </marker>
    );

    const message = (d: string, color: string, begin: number, reverse = false) => (
        <circle r={4.5} fill={color} stroke="#fff" strokeWidth={1.5}>
            <animateMotion dur="1.5s" begin={`${begin}s`} repeatCount="indefinite" path={d}
                keyPoints={reverse ? '1;0' : '0;1'} keyTimes="0;1" calcMode="linear" />
        </circle>
    );

    return (
        <svg viewBox="0 0 480 452" className="h-auto w-full" fontFamily={MONO} role="img"
            aria-label="The graph of the model: a normal prior for μ, a gamma prior for τ, and a loop with 100 observations y[i] that depend on both">
            <defs>
                {marker('hello-edge', EDGE, 6)}
                {marker(`hello-${MU.slice(1)}`, MU, 3.6)}
                {marker(`hello-${TAU.slice(1)}`, TAU, 3.6)}
            </defs>

            <g style={fade(has(2))}>
                <g {...part('loop')}>
                    <rect x={130} y={216} width={220} height={226} rx={9} fill={LOOP} fillOpacity={0.05} stroke={LOOP} strokeOpacity={0.5} />
                    <text x={140} y={433} fontSize={11} fill={LOOP}>for i in eachindex(y) × 100</text>
                </g>
            </g>

            <g style={fade(has(0))}>
                <g {...part('mu')}>
                    {factor(110, 31, 168, 'NormalMeanVariance', 'μ = 0.0, v = 100.0')}
                    {edge(EDGES.priorMu, has(0), MU, false)}
                    {variable(170, 'μ', MU)}
                </g>
            </g>
            <g style={fade(has(1))}>
                <g {...part('tau')}>
                    {factor(370, 31, 148, 'GammaShapeRate', 'α = 1.0, β = 1.0')}
                    {edge(EDGES.priorTau, has(1), TAU, false)}
                    {variable(310, 'τ', TAU)}
                </g>
            </g>
            <g style={fade(has(3))}>
                <g {...part('y')}>
                    {edge(EDGES.muY, has(3), MU, true)}
                    {edge(EDGES.tauY, has(3), TAU, true)}
                    <g style={fade(cut)} strokeLinecap="round">
                        <path d="M196,212 L212,202" stroke="#fff" strokeWidth={9} />
                        <path d="M196,212 L212,202" stroke={MU} strokeWidth={3} />
                        <path d="M284,212 L268,202" stroke="#fff" strokeWidth={9} />
                        <path d="M284,212 L268,202" stroke={TAU} strokeWidth={3} />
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
                </g>
            </g>

            {inferring && animate && (
                <g aria-hidden>
                    {message(EDGES.priorMu, MU, 0)}
                    {message(EDGES.priorTau, TAU, 0)}
                    {message(EDGES.y, EDGE, 0, true)}
                    {message(EDGES.muY, MU, 0, true)}
                    {message(EDGES.tauY, TAU, 0, true)}
                    {message(EDGES.muY, MU, -0.75)}
                    {message(EDGES.tauY, TAU, -0.75)}
                </g>
            )}
            <Posterior x={8} y={116} color={MU} name="μ" range={[2, 6]} curve={ITERATIONS[iteration].mu} visible={inferring} animate={animate && inferring} />
            <Posterior x={368} y={116} color={TAU} name="τ" range={[0, 6]} curve={ITERATIONS[iteration].tau} gamma visible={inferring} animate={animate && inferring} />
            <text x={472} y={433} textAnchor="end" fontSize={11.5} fill="#57606a" style={fade(inferring)}>iteration {iteration + 1} of 5</text>
        </svg>
    );
}

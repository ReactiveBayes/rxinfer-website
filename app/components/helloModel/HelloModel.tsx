'use client'

import { KeyboardEvent, useEffect, useRef, useState } from 'react';
import { Boxes, LucideIcon, Pause, Play, Split, TriangleAlert, Waypoints } from 'lucide-react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneLight } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { useIsVisible } from '../../hooks/useIsVisible';
import { LINE_PARTS, PART_LINES, Part, STEPS } from './content';
import ModelPicture from './ModelPicture';

const ICONS: LucideIcon[] = [Boxes, Split, Waypoints, TriangleAlert];
/** Milliseconds that a finished step stays before the next one starts. */
const REST = 4500;

// Shows how the code of a model becomes a picture, step by step. It plays by itself while it is on the screen;
// a click on a step plays only that step.
export default function HelloModel() {
    const [step, setStep] = useState(0);
    const [beat, setBeat] = useState(0);
    const [playing, setPlaying] = useState(true);
    const [reduced, setReduced] = useState(false);
    const [hot, setHot] = useState<Part | null>(null);
    const tabs = useRef<(HTMLButtonElement | null)[]>([]);
    const { isVisible, targetRef } = useIsVisible({ threshold: 0.25 });

    const current = STEPS[step];
    const last = current.beats.length - 1;

    useEffect(() => {
        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        setReduced(true);
        setPlaying(false);
        setBeat(STEPS[0].beats.length - 1);
    }, []);

    useEffect(() => {
        if (!isVisible || reduced || hot) return;
        if (beat < last) {
            const timer = setTimeout(() => setBeat(beat + 1), current.pace);
            return () => clearTimeout(timer);
        }
        if (!playing) return;
        const timer = setTimeout(() => {
            setStep((step + 1) % STEPS.length);
            setBeat(0);
        }, REST);
        return () => clearTimeout(timer);
    }, [isVisible, reduced, hot, playing, step, beat, last, current.pace]);

    const select = (i: number) => {
        setPlaying(false);
        setHot(null);
        setStep(i);
        setBeat(reduced ? STEPS[i].beats.length - 1 : 0);
    };

    const onKeyDown = (e: KeyboardEvent) => {
        const n = STEPS.length;
        const next = { ArrowRight: (step + 1) % n, ArrowLeft: (step + n - 1) % n, Home: 0, End: n - 1 }[e.key];
        if (next === undefined) return;
        e.preventDefault();
        select(next);
        tabs.current[next]?.focus();
    };

    const failing = step === 3;
    const active = hot ? PART_LINES[hot] : current.beats[beat];
    const lineProps = (line: number) => {
        const [from, to] = current.block;
        const on = line === active;
        const red = failing && line === 6 && beat > 0;
        return {
            onPointerEnter: () => setHot(LINE_PARTS[line] ?? null),
            onPointerLeave: () => setHot(null),
            style: {
                display: 'block',
                margin: '0 -1rem',
                padding: '0 1rem',
                boxShadow: on ? `inset 3px 0 0 ${red ? '#cf222e' : '#0aa8a7'}` : 'none',
                background: on ? (red ? '#ffebe9' : '#e3f6f5') : 'transparent',
                opacity: on || (line >= from && line <= to) ? 1 : 0.35,
                transition: 'background .3s, opacity .3s',
            },
        };
    };

    return (
        <div ref={el => { targetRef.current = el; }} className="mt-12">
            <div className="flex items-center justify-center gap-2">
                <div role="tablist" aria-label="From the code to the result" onKeyDown={onKeyDown}
                    className="flex items-center gap-0.5 rounded-full bg-slate-100/80 p-1 ring-1 ring-inset ring-slate-200/80">
                    {STEPS.map(({ title }, i) => {
                        const Icon = ICONS[i], on = i === step;
                        return (
                            <button key={title} type="button" role="tab" ref={el => { tabs.current[i] = el; }}
                                id={`hello-tab-${i}`} aria-selected={on} aria-controls="hello-panel" aria-label={title} tabIndex={on ? 0 : -1} onClick={() => select(i)}
                                className={`flex items-center rounded-full px-3 py-2 text-sm font-semibold transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0aa8a7]/60 md:px-4 md:text-[15px]
                                    ${on ? 'bg-white text-[#087f7e] shadow-sm ring-1 ring-[#0aa8a7]/25' : 'text-slate-500 hover:text-slate-800'}`}>
                                <Icon aria-hidden strokeWidth={2.2} className={`h-4 w-4 shrink-0 ${on ? 'text-[#0aa8a7]' : ''}`} />
                                <span className={`${on ? 'ml-2' : 'hidden'} md:ml-2 md:inline`}>{title}</span>
                            </button>
                        );
                    })}
                </div>
                {!reduced && (
                    <button type="button" onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pause the animation' : 'Play the animation'}
                        className="rounded-full p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0aa8a7]">
                        {playing ? <Pause aria-hidden className="h-4 w-4" /> : <Play aria-hidden className="h-4 w-4" />}
                    </button>
                )}
            </div>
            <p key={step} className="sg-fade-in mx-auto mt-4 min-h-[6em] max-w-3xl text-center text-[15px] leading-normal text-gray-600 sm:min-h-[3.2em] md:text-lg">
                {current.caption}
            </p>

            <div id="hello-panel" role="tabpanel" aria-labelledby={`hello-tab-${step}`}
                className="mt-4 grid overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl lg:grid-cols-2">
                <div className="flex min-w-0 flex-col border-b border-slate-200 bg-[#fafafa] lg:min-h-[35rem] lg:border-b-0 lg:border-r">
                    <SyntaxHighlighter language="julia" style={oneLight} showLineNumbers wrapLines lineProps={lineProps}
                        lineNumberStyle={{ minWidth: '2.8em', opacity: 0.45 }}
                        customStyle={{ margin: 0, padding: '1.25rem 1rem', fontSize: 'clamp(0.6rem, 2.55vw, 0.8125rem)', lineHeight: 1.65, overflowX: 'auto', background: 'transparent' }}>
                        {current.code}
                    </SyntaxHighlighter>
                    {failing && (
                        <div className="mx-4 mb-4 rounded-xl border border-red-200 bg-white p-4 font-mono text-xs leading-relaxed text-slate-700 transition-opacity duration-500"
                            style={{ opacity: beat > 0 ? 1 : 0 }}>
                            <p><span className="font-bold text-red-700">MissingFactorizationError</span>: inference failed, most likely because variables of a statement need a factorization.</p>
                            <p className="mt-2 text-red-700">y[i] ~ Normal(mean = μ, precision = τ)</p>
                            <p>← `μ` and `τ` are unknown together, line 6 of `sensor`</p>
                            <div className="transition-opacity duration-500" style={{ opacity: beat > 1 ? 1 : 0 }}>
                                <p className="mt-2">What to try: assume that the variables are independent in the posterior, and start from the priors:</p>
                                <p className="mt-1 rounded bg-green-50 px-2 py-1 text-green-800">infer(...; constraints = MeanField(), initialization = FromPriors(), iterations = 10)</p>
                            </div>
                        </div>
                    )}
                </div>
                <div className="flex min-w-0 items-center justify-center p-4 md:p-6">
                    <div className="w-full max-w-[34rem]">
                        <ModelPicture step={step} beat={beat} hot={hot} onHover={setHot} animate={!reduced} />
                    </div>
                </div>
            </div>
            <p className="mt-3 text-center text-xs text-slate-500 md:text-sm">Point at a line or at a node to see which parts belong together</p>
        </div>
    );
}

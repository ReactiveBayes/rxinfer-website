'use client'

import BlockHeader from "./BlockHeader"
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from 'recharts'
import Link from "next/link"

interface FeatureCardProps {
    title: string
    description: string
    gradient: string
    borderColor: string
}

function FeatureCard({
    title,
    description,
    gradient,
    borderColor
}: FeatureCardProps) {
    return (
        <div className={`group p-4 rounded-xl bg-gradient-to-r ${gradient} border ${borderColor}
            shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}>
            <div className="flex items-center gap-3 px-2">
                <div className="flex flex-col">
                    <h4 className="font-semibold text-gray-700">{title}</h4>
                    <p className="text-gray-600">
                        {description}
                    </p>
                </div>
            </div>

        </div>
    )
}

const features = [
    {
        title: "Closed-form updates",
        description: "Conjugate parts of a model need no sampling and no gradients",
        gradient: "from-green-50 to-blue-50",
        borderColor: "border-green-200"
    },
    {
        title: "Incremental updates",
        description: "A new observation updates only the messages that depend on it",
        gradient: "from-blue-50 to-purple-50",
        borderColor: "border-blue-200"
    },
    {
        title: "Precompiled inference",
        description: "First call of infer in a new session: 0.1 s in version 6.4 and 7.6 s in 6.3, for a small conjugate model",
        gradient: "from-purple-50 to-pink-50",
        borderColor: "border-purple-200"
    }
]

const performanceData = [
    {
        name: 'Time to convergence',
        RxInfer: 103.33,
        HMC: 33388.15,
    }
]

export default function RxInferIsFast() {
    return (
        <section id="rxinfer-is-fast" className="w-full gap-12 py-20">
            <BlockHeader
                id="rxinfer-is-fast"
                title="Speed and Efficiency"
                subtitle="A comparison with Hamiltonian Monte Carlo"
                align="center"
            />
            <div className="flex flex-col">
                <div className="flex flex-col gap-4 p-8">
                    <p className="text-lg text-gray-600 leading-relaxed text-center mb-8">
                        This benchmark measures the time to convergence for the posterior of a linear dynamical system.
                        On this problem, message passing in RxInfer is more than <span className="font-semibold text-green-600">300 times faster</span> than Hamiltonian Monte Carlo (HMC).
                    </p>
                    <ResponsiveContainer width="100%" height={160}>
                        <BarChart
                            data={performanceData}
                            layout="vertical"
                            margin={{ top: 0, right: 120, left: 0, bottom: 20 }}
                        >
                            <XAxis
                                type="number"
                                tick={{ fill: '#666' }}
                                tickFormatter={(value: number) => (value / 1000).toFixed(0)}
                                ticks={[0, 10000, 20000, 30000]}
                                label={{
                                    value: 'Seconds',
                                    position: 'bottom',
                                    fill: '#666'
                                }}
                            />
                            <YAxis
                                type="category"
                                dataKey="name"
                                hide={true}
                            />
                            <Bar
                                dataKey="RxInfer"
                                isAnimationActive={false}
                                fill="#22c55e"
                                radius={4}
                                label={{
                                    position: 'right',
                                    fill: '#22c55e',
                                    fontSize: 18,
                                    fontWeight: 'bold',
                                    formatter: (value: number) => `RxInfer\u00a0${(value / 1000).toFixed(1)}\u00a0s`
                                }}
                            />
                            <Bar
                                dataKey="HMC"
                                isAnimationActive={false}
                                fill="#cbd5e1"
                                radius={4}
                                label={{
                                    position: 'right',
                                    fill: '#94a3b8',
                                    fontSize: 16,
                                    fontWeight: 'bold',
                                    formatter: (value: number) => `HMC\u00a0${(value / 1000).toFixed(1)}\u00a0s`
                                }}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                    <div className="flex flex-row items-center gap-2">
                        <p className="text-sm flex-1 text-gray-500">
                            Time to convergence, lower is better
                        </p>
                        <Link
                            href="https://github.com/ReactiveBayes/RxInfer.jl/tree/main/benchmarks"
                            target="_blank"
                            className="text-sm font-medium border border-gray-200 hover:border-blue-300 text-gray-400 hover:text-blue-800 flex items-center gap-2 px-3 py-1 rounded-full hover:bg-blue-100 transition-colors duration-200"
                        >
                            View benchmark details
                        </Link>
                        <Link
                            href="https://benchmarks.rxinfer.com"
                            target="_blank"
                            className="text-sm font-medium border border-gray-200 hover:border-blue-300 text-gray-400 hover:text-blue-800 flex items-center gap-2 px-3 py-1 rounded-full hover:bg-blue-100 transition-colors duration-200"
                        >
                            View live benchmarks dashboard
                        </Link>
                    </div>
                </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {features.map((feature, index) => (
                    <FeatureCard key={index} {...feature} />
                ))}
            </div>
        </section>
    )
}

import Link from 'next/link';
import { BookOpen, Code2 } from 'lucide-react';
import BlockHeader from './BlockHeader';

export default function WhatIsRxInfer() {
    return (
        <section id="what-is-rxinfer">
            <p className="text-xl text-center text-gray-700 leading-relaxed mt-8 mb-16">
                RxInfer.jl is a Julia package for Bayesian inference. You write a probabilistic model as Julia code, RxInfer turns it into a factor graph, and message passing on that graph computes the posterior distributions. It is used for signal processing, machine learning, and active inference.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Link href="https://docs.rxinfer.com"
                    className="flex flex-col border border-2 border-blue-200 items-center p-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-blue-50 to-indigo-100 relative before:absolute before:inset-0 before:p-[2px] before:bg-gradient-to-r before:from-blue-500 before:to-indigo-600 before:rounded-lg before:-z-10">
                    <div className="p-4 rounded-full bg-gradient-to-br from-blue-600 to-indigo-300 mb-4">
                        <BookOpen className="w-12 h-12 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Documentation</h3>
                    <p className="text-gray-600 text-center">
                        Guides for each part of RxInfer, and the API reference
                    </p>
                </Link>

                <Link href="https://examples.rxinfer.com"
                    className="flex flex-col border border-2 border-green-200 items-center p-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-green-50 to-emerald-100 relative before:absolute before:inset-0 before:p-[2px] before:bg-gradient-to-r before:from-green-500 before:to-emerald-600 before:rounded-lg before:-z-10">
                    <div className="p-4 rounded-full bg-gradient-to-br from-green-600 to-emerald-300 mb-4">
                        <Code2 className="w-12 h-12 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2 bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">Examples</h3>
                    <p className="text-gray-600 text-center">
                        More than 60 notebooks, from a coin toss to a drone controller
                    </p>
                </Link>
            </div>

        </section>
    );
}
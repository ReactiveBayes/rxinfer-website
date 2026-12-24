import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import BlockHeader from './BlockHeader'
import HelloModel from './helloModel/HelloModel'

export default function HelloRxInfer() {
    return (
        <section id="hello-rxinfer" className="w-full py-20">
            <BlockHeader
                id="hello-rxinfer"
                title="Hello World with RxInfer"
                subtitle="Estimate the mean and the precision of noisy measurements"
                align="center"
            />
            <HelloModel />
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <Link
                    href="https://docs.rxinfer.com/stable/manuals/getting-started/"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-green-600 px-6 py-3 text-lg font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                    Getting started guide
                    <ArrowRight className="h-5 w-5" />
                </Link>
                <Link
                    href="https://examples.rxinfer.com"
                    className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-6 py-3 text-lg font-semibold text-slate-700 transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg"
                >
                    More examples
                </Link>
            </div>
        </section>
    )
}

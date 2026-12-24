'use client'

import { ArrowRight } from "lucide-react"
import Link from "next/link"
import BlockHeader from "./BlockHeader"

interface YouTubeVideo {
    title: string
    description: string
    videoId: string
    author?: string
    tags?: string[]
    startTime?: number
}

const featuredTalk: YouTubeVideo = {
    title: "RxInfer: Reactive Message Passing Based Inference",
    description: "The talk explains reactive message passing, how RxInfer implements it, and what it is used for.",
    videoId: "qXrvDVm_fnE",
    author: "Dmitry Bagaev",
    tags: ["JuliaCon 2023", "Tutorial", "Message Passing", "Reactive Programming"]
}

const communityVideos: YouTubeVideo[] = [
    {
        title: "User-friendly Inference with RxInfer's ProjectedTo Constraints",
        description: "Traditional message passing-based Bayesian inference algorithms are fast but often struggle with real-world models that lack closed-form update rules, such as those with non-conjugate terms or any external code integrated into RxInfer: differential equation solvers, root finding, or even code outside of Julia. The Bayesian inference package RxInfer (from v3) introduces a powerful projection mechanism that overcomes this limitation, enabling modelers to maintain the speed of message passing while handling complex model components.",
        videoId: "Jf3QfHFgfFE",
        author: "Mykola Lukashchuk and Dmitry Bagaev",
        tags: ["JuliaCon", "Optimization"]
    },
    {
        title: "Getting Started with Bayes in Engineering: Implementing Kalman Filters with RxInfer.jl",
        description: "A practical guide to implementing Bayesian methods in engineering applications, demonstrating how to handle uncertainty using Kalman filters and modern tools.",
        videoId: "w1EU-B5Gzoo",
        author: "Victor Flores Terrazas",
        tags: ["PyCon DE & PyData", "Bayesian Methods", "Engineering", "Kalman Filters"]
    },
    {
        title: "Generalized Coordinates in RxInfer.jl",
        description: "A video of the Active Inference Institute, with code from the RxInfer examples",
        videoId: "qUJK1IDxKzg",
        author: "Active Inference Institute"
    },
    {
        title: "Fast Bayesian Inference with RxInfer.jl",
        description: "A comprehensive guide to performing fast Bayesian inference using RxInfer.jl",
        videoId: "KuluqEzFtm8"
    },
    {
        title: "Intro to RxInfer by Doggo.jl",
        description: "Get started with RxInfer through this beginner-friendly introduction",
        videoId: "_vVHWzK9NEI"
    },
    {
        title: "Variational inference with RxInfer",
        description: "Learn about variational inference techniques in RxInfer by Doggo.jl",
        videoId: "qnj0PKc734g"
    },
    {
        title: "Active Inference Symposium",
        description: "Explore RxInfer's applications in Active Inference",
        videoId: "PVeyvHSAwmk",
        startTime: 5484
    },
    {
        title: "Keep Calm and Trust AI",
        description: "Instead of asking an LLM to guess facts, let it orchestrate real probabilistic inference. This talk shows how RxInfer and an MCP server connect a language interface to a Bayesian linear regression model, combining probabilistic programming with tool calling to produce AI systems that are transparent, verifiable, and reliable.",
        videoId: "s4hwHTJ9SMU",
        tags: ["PyData", "LLM", "MCP", "Bayesian Regression"]
    }
]

function FeaturedVideoCard({ video }: { video: YouTubeVideo }) {
    const videoUrl = `https://www.youtube.com/embed/${video.videoId}${video.startTime ? `?start=${video.startTime}` : ''}`

    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-4">
                <p className="text-gray-600 text-center">
                    {video.description}
                </p>
            </div>

            <div className="w-full max-w-4xl mx-auto">
                <div className="relative w-full pb-[56.25%]">
                    <iframe
                        className="absolute top-0 left-0 w-full h-full rounded-xl"
                        src={videoUrl}
                        title={video.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                    />
                </div>
            </div>
        </div>
    )
}

function CommunityVideoCard({ video }: { video: YouTubeVideo }) {
    const videoUrl = `https://www.youtube.com/embed/${video.videoId}${video.startTime ? `?start=${video.startTime}` : ''}`

    return (
        <div className="flex flex-col gap-3">
            <div className="relative w-full pb-[56.25%]">
                <iframe
                    className="absolute top-0 left-0 w-full h-full rounded-lg"
                    src={videoUrl}
                    title={video.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                />
            </div>
            <h3 className="text-lg font-semibold text-gray-800">
                {video.title}
            </h3>
            {video.author && <p className="-mt-2 text-sm text-gray-500">{video.author}</p>}
        </div>
    )
}

export default function YouTubeVideos() {
    return (
        <section id="videos" className="w-full flex flex-col gap-16 py-20">
            <BlockHeader
                id="videos"
                title="Videos"
                subtitle="A talk about RxInfer at JuliaCon 2023"
                align="center"
            />
            <FeaturedVideoCard video={featuredTalk} />

            <div className="flex flex-col gap-4">
                <h1 className="text-3xl font-bold text-center bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                    Community videos
                </h1>
                <p className="text-gray-600 text-center mb-8">
                    Tutorials and talks by RxInfer users and developers
                </p>
                <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {communityVideos.map((video, index) => (
                        <CommunityVideoCard key={index} video={video} />
                    ))}
                </div>
            </div>
        </section>
    )
}

'use client'

import BlockHeader from "./BlockHeader"
import { useState } from "react"
import { ArrowRight, ChevronRight } from "lucide-react"
import Link from "next/link"
import { VideoComponent } from "./LazyVideo"

interface DemoCase {
    title: string
    description: string
    videoUrl: string
    tags: string[]
}

const demoCases: DemoCase[] = [
    {
        title: "Hidden states of a double pendulum",
        description: "Only one of the two angles is measured, with noise. RxInfer estimates both angles and both velocities, with their uncertainty.",
        videoUrl: "/videos/nlds.webm",
        tags: ["Nonlinear dynamics", "State estimation"]
    },
    {
        title: "Trajectory planning without collisions",
        description: "Four agents of different sizes move to their goals. Inference finds trajectories that avoid the obstacles and the other agents.",
        videoUrl: "/videos/collision.webm",
        tags: ["Planning", "Multiple agents"]
    },
    {
        title: "Control with active inference",
        description: "An agent infers its next action from a model of its environment and a goal: a car on a hill, a pendulum, a drone, and a cart with a pole.",
        videoUrl: "/videos/aif.webm",
        tags: ["Active inference", "Control"]
    },
    {
        title: "Pose tracking with uncertainty",
        description: "A standard machine learning model gives the pose in each video frame. A probabilistic model on top of it tracks the pose over time and shows how certain it is.",
        videoUrl: "/videos/posetracking.webm",
        tags: ["Computer vision", "Tracking"]
    },
]

function DemoCard({ demo, align }: { demo: DemoCase, align: "left" | "right" }) {
    return (
        <div className="flex flex-col gap-6">
            <div className={`flex flex-col gap-4 ${align === "left" ? "text-left" : "text-right"}`}>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                    {demo.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                    {demo.description}
                </p>
                <div className={`flex flex-wrap gap-2 ${align === "left" ? "justify-start" : "justify-end"}`}>
                    {demo.tags.map((tag, index) => (
                        <span
                            key={index}
                            className="px-3 py-1 bg-gradient-to-r from-green-50 to-blue-50 text-gray-700 border rounded-full text-sm font-medium"
                        >
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
            <div className="w-full rounded-xl overflow-hidden border border-slate-200 bg-white">
                <VideoComponent src={demo.videoUrl} />
            </div>
        </div>
    )
}

export default function ComplexProblems() {
    return (
        <section id="complex-problems" className="w-full py-20">
            <BlockHeader
                id="complex-problems"
                title="Applications"
                subtitle="Tracking, planning, and control"
                align="center"
            />
            <div className="mt-16 flex flex-col gap-16">
                {demoCases.map((demo, index) => (
                    <DemoCard key={index} demo={demo} align={index % 2 === 0 ? "left" : "right"} />
                ))}
            </div>
            <div className="flex flex-col gap-4 items-center mt-12">
                <p className="text-lg text-gray-600 leading-relaxed text-center mb-4">
                    The code of many more models is on the examples website.
                </p>
                <Link
                    href="https://examples.rxinfer.com"
                    className="inline-flex items-center gap-2 px-6 py-3 text-lg font-semibold text-white bg-gradient-to-r from-blue-600 to-green-600 rounded-full transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                >
                    All examples
                    <ArrowRight className="w-5 h-5" />
                </Link>
            </div>
        </section>
    )
}

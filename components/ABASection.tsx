import Link from 'next/link';
import { CheckCircle2, ArrowRight } from 'lucide-react';

const highlights = [
    'Communication and language skills',
    'Attention and task completion',
    'Social interaction and play',
    'Emotional regulation and coping',
    'Self-care and daily living skills',
    'Reducing behaviours that interfere with learning',
];

export default function ABASection() {
    return (
        <section className="py-16 lg:py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

                    {/* Left: text */}
                    <div>
                        <p className="text-brand-600 font-semibold tracking-wide uppercase text-sm mb-3">
                            New Service
                        </p>
                        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                            Applied Behaviour Analysis (ABA)
                        </h2>
                        <p className="text-lg text-gray-600 leading-relaxed mb-6">
                            ABA is a scientific, evidence-informed approach that helps children acquire useful skills, develop positive behaviours and become more independent. It is particularly effective for children with autism, developmental delays, communication difficulties and other developmental needs.
                        </p>
                        <p className="text-lg text-gray-600 leading-relaxed mb-8">
                            Rather than simply correcting behaviour, ABA seeks to understand why it occurs and teaches the child more appropriate ways to communicate and respond.
                        </p>

                        <div className="grid sm:grid-cols-2 gap-3 mb-10">
                            {highlights.map((item) => (
                                <div key={item} className="flex items-start gap-2">
                                    <CheckCircle2 className="w-5 h-5 text-brand-600 flex-shrink-0 mt-0.5" />
                                    <span className="text-gray-700 text-sm">{item}</span>
                                </div>
                            ))}
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link
                                href="/services/aba"
                                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-base font-bold bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-600 hover:to-brand-700 text-white rounded-full transition-all shadow-md hover:shadow-lg"
                            >
                                Learn about ABA
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                            <Link
                                href="/booking"
                                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-base font-bold border-2 border-brand-600 text-brand-600 hover:bg-brand-50 rounded-full transition-all"
                            >
                                Book an assessment
                            </Link>
                        </div>
                    </div>

                    {/* Right: highlight card */}
                    <div className="bg-gradient-to-br from-brand-50 to-amber-50 rounded-2xl p-8 lg:p-10">
                        <h3 className="text-xl font-bold text-gray-900 mb-6">
                            What makes ABA different?
                        </h3>
                        <div className="space-y-6">
                            {[
                                {
                                    title: 'Understand before correcting',
                                    body: 'ABA examines what happens before and after a behaviour to identify what the child may be trying to communicate — then teaches a better alternative.',
                                },
                                {
                                    title: 'Individualised from the start',
                                    body: 'Every child gets a plan built around their specific strengths, needs and learning style. There is no generic programme.',
                                },
                                {
                                    title: 'Parents are part of the process',
                                    body: 'Skills learned in sessions are reinforced at home. Parents learn strategies so progress continues beyond the therapy room.',
                                },
                                {
                                    title: 'Progress is measured',
                                    body: 'Every session is observed and recorded. If a strategy is not working, the plan is adjusted — not the child.',
                                },
                            ].map((item) => (
                                <div key={item.title} className="flex gap-4">
                                    <div className="w-2 h-2 rounded-full bg-brand-600 flex-shrink-0 mt-2.5" />
                                    <div>
                                        <h4 className="font-bold text-gray-900 mb-1">{item.title}</h4>
                                        <p className="text-gray-600 text-sm leading-relaxed">{item.body}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

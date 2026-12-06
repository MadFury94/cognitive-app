import type { Metadata } from "next";
import PageHeader from '@/components/PageHeader';
import ServiceBookingForm from '@/components/services/ServiceBookingForm';
import { CheckCircle2, Clock, Users, Heart, TrendingUp, MessageSquare } from 'lucide-react';

export const metadata: Metadata = {
    title: "ABA Therapy Lagos | Applied Behaviour Analysis for Children | Cogniskills",
    description: "Cogniskills offers Applied Behaviour Analysis (ABA) therapy in Lagos for children with autism, developmental delays and learning difficulties. Individualised programmes to build communication, independence and positive behaviour.",
    alternates: { canonical: "https://cogniskillsleh.com/services/aba" },
    keywords: [
        "ABA therapy Lagos",
        "Applied Behaviour Analysis Nigeria",
        "ABA for autism Lagos",
        "behaviour therapy for children Nigeria",
        "ABA therapy Lekki",
        "autism behaviour support Lagos",
        "ABA intervention Nigeria",
        "children behaviour therapy Lagos"
    ],
    openGraph: {
        title: "ABA Therapy Lagos | Applied Behaviour Analysis for Children | Cogniskills",
        description: "Individualised ABA therapy in Lagos helping children with autism and developmental difficulties develop communication, independence and meaningful everyday skills.",
        url: "https://cogniskillsleh.com/services/aba",
        type: "website",
    },
};

export default function ABAPage() {
    return (
        <div className="min-h-screen">
            <PageHeader
                label="APPLIED BEHAVIOUR ANALYSIS (ABA)"
                title="Helping children develop meaningful skills, positive behaviours and greater independence"
                description="ABA is a scientific, evidence-informed approach to understanding how children learn and why they behave the way they do. We use it to help children build real skills that make a difference at home, in school and in their communities."
                imageSrc="https://res.cloudinary.com/dqwfjxn8g/image/upload/q_auto/f_auto/v1776381449/boy-doing-occupational-therapy-session_wtaz1e.jpg"
            />

            <section className="py-16 lg:py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-3 gap-12">
                        <div className="lg:col-span-2 space-y-12">

                            {/* What is ABA */}
                            <div>
                                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                                    What is Applied Behaviour Analysis (ABA)?
                                </h2>
                                <p className="text-lg text-gray-700 leading-relaxed mb-4">
                                    Every child learns differently. Some children pick up new skills naturally through everyday experiences, while others need more guidance, repetition, structure and encouragement to develop the same skills.
                                </p>
                                <p className="text-lg text-gray-700 leading-relaxed mb-4">
                                    Applied Behaviour Analysis (ABA) is a scientific, evidence-informed approach to understanding how children learn and why they behave the way they do. It uses established principles of learning and behaviour to help children acquire useful skills, develop positive behaviours and become more independent in their everyday lives.
                                </p>
                                <p className="text-lg text-gray-700 leading-relaxed mb-4">
                                    ABA examines what happens before a behaviour, the behaviour itself, and what happens afterwards. By understanding these patterns, therapists can identify what may be influencing a particular behaviour and develop appropriate strategies to support the child.
                                </p>
                                <p className="text-lg text-gray-700 leading-relaxed">
                                    At Cogniskills, our focus in ABA is on helping children develop skills that make a meaningful difference in their everyday lives — at home, in school and within their communities.
                                </p>
                            </div>

                            {/* Programme Highlights */}
                            <div className="bg-gradient-to-br from-brand-50 to-amber-50 rounded-2xl p-8">
                                <h3 className="text-2xl font-bold text-gray-900 mb-6">Programme Highlights</h3>
                                <div className="grid sm:grid-cols-2 gap-6">
                                    <div className="flex gap-4">
                                        <div className="w-12 h-12 bg-brand-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                            <Clock className="w-6 h-6 text-brand-600" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-900 mb-1">Duration</h4>
                                            <p className="text-gray-700 text-sm">Tailored to the child's needs</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-4">
                                        <div className="w-12 h-12 bg-brand-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                            <Users className="w-6 h-6 text-brand-600" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-900 mb-1">Sessions</h4>
                                            <p className="text-gray-700 text-sm">2–5 sessions per week</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-4">
                                        <div className="w-12 h-12 bg-brand-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                            <Heart className="w-6 h-6 text-brand-600" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-900 mb-1">Approach</h4>
                                            <p className="text-gray-700 text-sm">Individualised, child-centred</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-4">
                                        <div className="w-12 h-12 bg-brand-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                            <TrendingUp className="w-6 h-6 text-brand-600" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-900 mb-1">Progress</h4>
                                            <p className="text-gray-700 text-sm">Observed and recorded each session</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Why ABA is Important */}
                            <div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-6">Why is ABA Important for Children?</h3>
                                <p className="text-lg text-gray-700 leading-relaxed mb-4">
                                    What parents sometimes describe as stubbornness, disobedience or a lack of cooperation may have a deeper explanation.
                                </p>
                                <p className="text-lg text-gray-700 leading-relaxed mb-4">
                                    A child who repeatedly throws objects may be struggling to communicate a need. A child who refuses to complete simple tasks may have difficulty understanding instructions, maintaining attention or transitioning between activities. Another child may become distressed whenever a routine changes because unexpected situations are genuinely difficult for them to manage.
                                </p>
                                <p className="text-lg text-gray-700 leading-relaxed">
                                    Rather than simply correcting these behaviours, ABA encourages us to understand why they occur and teach the child more appropriate ways to communicate, respond and interact. The ultimate aim is to help the child acquire meaningful skills that improve their independence, communication and quality of life.
                                </p>
                            </div>

                            {/* What Skills ABA Can Help Develop */}
                            <div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-6">What Skills Can ABA Help Develop?</h3>
                                <div className="space-y-4">
                                    {[
                                        'Communication and language — requesting, responding, expressing needs',
                                        'Attention and task completion — staying engaged and following through',
                                        'Social interaction — greeting, turn-taking, cooperative play',
                                        'Emotional regulation — managing frustration, transitions and change',
                                        'Following instructions — simple and multi-step directions',
                                        'Self-care and daily living — feeding, dressing, hygiene, routines',
                                        'Play and leisure — functional play, sharing, pretend play',
                                        'Reducing behaviours that interfere with learning or safety',
                                    ].map((item, index) => (
                                        <div key={index} className="flex items-start gap-3">
                                            <CheckCircle2 className="w-6 h-6 text-brand-600 flex-shrink-0 mt-0.5" />
                                            <span className="text-gray-700 text-lg">{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Who Can Benefit */}
                            <div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-6">Who Can Benefit From ABA?</h3>
                                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                                    ABA may be beneficial for children who experience difficulties with learning, communication, behaviour, social interaction and everyday functioning. It is commonly used to support children with:
                                </p>
                                <div className="space-y-4">
                                    {[
                                        'Autism Spectrum Disorder (ASD)',
                                        'Global developmental delay',
                                        'Intellectual disabilities',
                                        'Speech and language difficulties',
                                        'Difficulties with attention and task completion',
                                        'Challenges with emotional and behavioural regulation',
                                        'Difficulties with social interaction',
                                        'Delays in developing self-care and independent living skills',
                                    ].map((item, index) => (
                                        <div key={index} className="flex items-start gap-3">
                                            <CheckCircle2 className="w-6 h-6 text-brand-600 flex-shrink-0 mt-0.5" />
                                            <span className="text-gray-700 text-lg">{item}</span>
                                        </div>
                                    ))}
                                </div>
                                <p className="text-lg text-gray-700 leading-relaxed mt-6">
                                    A child does not need an autism diagnosis before their learning and behaviour can be assessed for appropriate behavioural support.
                                </p>
                            </div>

                            {/* How ABA Works */}
                            <div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-6">How Does ABA Work?</h3>
                                <p className="text-lg text-gray-700 leading-relaxed mb-8">
                                    ABA is not a one-size-fits-all programme. Each child receives an intervention plan based on their individual strengths, developmental needs and areas of difficulty.
                                </p>
                                <div className="space-y-6">
                                    <div className="border-l-4 border-brand-600 pl-6">
                                        <h4 className="text-xl font-bold text-gray-900 mb-2">1. Initial Assessment</h4>
                                        <p className="text-gray-700">We assess the child's current abilities, behaviour patterns, communication skills and learning needs. Parents and caregivers are interviewed because they provide essential information about how the child functions at home and in other environments.</p>
                                    </div>
                                    <div className="border-l-4 border-brand-600 pl-6">
                                        <h4 className="text-xl font-bold text-gray-900 mb-2">2. Identifying Goals</h4>
                                        <p className="text-gray-700">Specific and measurable goals are established based on what will make a meaningful difference in the child's everyday life — whether that is communicating basic needs, following instructions, independent feeding or appropriate interaction with peers.</p>
                                    </div>
                                    <div className="border-l-4 border-brand-600 pl-6">
                                        <h4 className="text-xl font-bold text-gray-900 mb-2">3. Individualised Intervention Plan</h4>
                                        <p className="text-gray-700">The therapist develops a plan outlining the skills to be taught, the strategies to be used and how progress will be monitored. The plan is adjusted to suit the child's age, developmental level and learning style.</p>
                                    </div>
                                    <div className="border-l-4 border-brand-600 pl-6">
                                        <h4 className="text-xl font-bold text-gray-900 mb-2">4. Structured Teaching and Natural Learning</h4>
                                        <p className="text-gray-700">New skills are taught through appropriate activities, demonstrations, prompts, repetition and play. Some activities are structured; others take place naturally during mealtimes, classroom activities and everyday routines.</p>
                                    </div>
                                    <div className="border-l-4 border-brand-600 pl-6">
                                        <h4 className="text-xl font-bold text-gray-900 mb-2">5. Positive Reinforcement</h4>
                                        <p className="text-gray-700">Positive reinforcement is one of the core principles of ABA. When a child successfully demonstrates a targeted skill, the therapist provides meaningful encouragement — praise, a preferred activity or another appropriate reward. What motivates one child may not motivate another, so reinforcement is always individualised.</p>
                                    </div>
                                    <div className="border-l-4 border-brand-600 pl-6">
                                        <h4 className="text-xl font-bold text-gray-900 mb-2">6. Monitoring Progress</h4>
                                        <p className="text-gray-700">Progress is observed and recorded throughout the intervention. The therapist examines how consistently the child performs targeted skills, the level of assistance required and whether the child can apply skills in different situations. If a strategy is not producing the expected improvement, the plan is reviewed and adjusted.</p>
                                    </div>
                                    <div className="border-l-4 border-brand-600 pl-6">
                                        <h4 className="text-xl font-bold text-gray-900 mb-2">7. Parent and Caregiver Involvement</h4>
                                        <p className="text-gray-700">Children learn best when skills developed during therapy are supported in everyday environments. Parents are encouraged to participate, learning how to reinforce newly acquired skills, encourage communication and respond consistently to specific behaviours at home.</p>
                                    </div>
                                </div>
                            </div>

                            {/* Common Techniques */}
                            <div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-6">Common ABA Techniques</h3>
                                <div className="space-y-6">
                                    {[
                                        {
                                            title: 'Discrete Trial Training (DTT)',
                                            desc: 'A structured teaching approach in which a skill is broken into small steps. The therapist presents an instruction, allows the child to respond and provides appropriate feedback and reinforcement.'
                                        },
                                        {
                                            title: 'Natural Environment Teaching (NET)',
                                            desc: "Teaching skills during everyday activities and play. The therapist uses situations that naturally interest the child to create learning opportunities — for example, encouraging a child to request a toy car, identify its colour or take turns playing with it."
                                        },
                                        {
                                            title: 'Task Analysis',
                                            desc: "Breaking a complex activity into smaller, manageable steps. Handwashing, for example, is divided into turning on the tap, wetting the hands, applying soap, rubbing, rinsing and drying. Each step is taught until the child can complete the routine independently."
                                        },
                                        {
                                            title: 'Prompting and Prompt Fading',
                                            desc: 'Prompts are forms of assistance that help a child complete a task correctly. As the child becomes more confident, assistance is gradually reduced so the child can perform the activity independently.'
                                        },
                                        {
                                            title: 'Functional Communication Training (FCT)',
                                            desc: 'Teaching children appropriate ways to communicate the needs that may otherwise be expressed through challenging behaviours. A child who screams for attention may be taught to call an adult, use a gesture or communicate through an appropriate system.'
                                        },
                                    ].map((item, index) => (
                                        <div key={index} className="bg-gray-50 rounded-xl p-6">
                                            <h4 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h4>
                                            <p className="text-gray-700 leading-relaxed">{item.desc}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* ABA vs Discipline */}
                            <div className="bg-gradient-to-br from-brand-50 to-amber-50 rounded-2xl p-8">
                                <h3 className="text-2xl font-bold text-gray-900 mb-4">What Makes ABA Different From Ordinary Discipline?</h3>
                                <p className="text-gray-700 leading-relaxed mb-4">
                                    Ordinary discipline may focus on correcting behaviour without necessarily understanding why it occurs. ABA takes a more systematic approach. It examines the circumstances surrounding the behaviour, identifies possible reasons for it and develops strategies to teach the child more appropriate and useful responses.
                                </p>
                                <p className="text-gray-700 leading-relaxed mb-4">
                                    For example, if a child repeatedly leaves their seat during an activity, simply telling the child to sit down may not solve the underlying difficulty. The child may have a short attention span, may not understand the task, may need movement or may be trying to escape an activity that is too difficult.
                                </p>
                                <p className="text-gray-700 leading-relaxed">
                                    ABA is not about forcing children to suppress harmless differences or comply regardless of their comfort and safety. A child's dignity, communication, preferences and willingness to participate must be respected. The emphasis is on teaching useful replacement skills, not punishment.
                                </p>
                            </div>

                            {/* ABA and Other Therapies */}
                            <div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-4">ABA and Other Developmental Therapies</h3>
                                <p className="text-lg text-gray-700 leading-relaxed mb-4">
                                    Children with developmental difficulties may have needs that cannot be fully addressed through one intervention alone. A child may require speech and language therapy to develop communication, cognitive skills training to strengthen attention and memory, and ABA to support functional communication, learning behaviours and independent participation in everyday activities.
                                </p>
                                <p className="text-lg text-gray-700 leading-relaxed">
                                    At Cogniskills, we recognise the importance of looking at the child as a whole. Our approach is to understand the child's individual needs and consider how appropriate interventions can work together to support meaningful developmental progress.
                                </p>
                            </div>

                            {/* What Parents Can Expect */}
                            <div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-6">What Can Parents Expect?</h3>
                                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                                    Every child progresses at a different pace. Parents may begin to notice improvements such as:
                                </p>
                                <div className="space-y-4">
                                    {[
                                        'Better participation in learning activities',
                                        'Improved ability to follow instructions',
                                        'More effective ways of communicating needs',
                                        'Increased independence in everyday routines',
                                        'Better participation in play and social activities',
                                        'Improved ability to cope with everyday transitions',
                                        'Reduction in behaviours that interfere with learning or safety',
                                        'Greater confidence in attempting new activities',
                                    ].map((item, index) => (
                                        <div key={index} className="flex items-start gap-3">
                                            <CheckCircle2 className="w-6 h-6 text-brand-600 flex-shrink-0 mt-0.5" />
                                            <span className="text-gray-700 text-lg">{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                        </div>

                        {/* Booking Form */}
                        <div className="lg:col-span-1">
                            <ServiceBookingForm serviceName="ABA Therapy" serviceSlug="aba" />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

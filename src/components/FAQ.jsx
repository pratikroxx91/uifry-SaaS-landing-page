import React from 'react'

const FAQ = () => {
    return (
        <section id='faq' className='mt-25'>
            <div className='space-y-5'>

                <div className='flex flex-col items-center text-center space-y-4 mb-10'>
                    <img src="/icons/logodark.png" alt="logodark" />
                    <h1 className='font-semibold text-4xl'>Frequently Asked Questions</h1>
                    <p>Here are some of the questions we get asked a lot</p>
                </div>


                <div className="collapse collapse-plus py-4 px-6 border border-base-500 
                        bg-[#3C3679] text-white">
                    <input type="radio" name="my-accordion-3" />
                    <div className="collapse-title font-semibold text-lg">
                        What is the best way to create a SaaS business today?
                    </div>
                    <div className="collapse-content text-md">
                        The best way to build a SaaS business is to start with a simple problem and solve it better than anyone else.
                        Begin with a lean MVP, validate it with real users, and then scale features based on feedback. Modern tools, cloud hosting, and no-code/low-code platforms make it easier than ever to launch quickly and iterate fast.
                    </div>
                </div>

                <div className="collapse collapse-plus py-4 px-6 border border-base-500 
                        bg-[#3C3679] text-white">
                    <input type="radio" name="my-accordion-3" />
                    <div className="collapse-title font-semibold text-lg">
                        Do I need to know how to code to run a SaaS product?
                    </div>
                    <div className="collapse-content text-md">
                        Not necessarily. Many SaaS founders use no-code tools, templates, or outsource development in the early stages.
                        What matters most is understanding the problem you’re solving and building a product people love. Technical partners or developers can handle the rest.
                    </div>

                </div>
                <div className="collapse collapse-plus py-4 px-6 border border-base-500 
                        bg-[#3C3679] text-white">
                    <input type="radio" name="my-accordion-3" />
                    <div className="collapse-title font-semibold text-lg">
                        How secure is my data on this platform?
                    </div>
                    <div className="collapse-content text-md">
                        Your data is protected with industry-standard encryption, secure cloud infrastructure, and routine security audits.
                        We prioritize privacy and follow strict best practices to keep your information safe and accessible only to you.
                    </div>
                </div>

                <div className="collapse collapse-plus py-4 px-6 border border-base-500 
                        bg-[#3C3679] text-white">
                    <input type="radio" name="my-accordion-3" />
                    <div className="collapse-title font-semibold text-lg">
                        Can I customize the features to fit my business needs?
                    </div>
                    <div className="collapse-content text-md">
                        Yes. Our platform is designed to be flexible.
                        You can customize workflows, analytics, notifications, and user settings to match your exact business requirements — without needing any technical skills.
                    </div>
                </div>

                <div className="collapse collapse-plus py-4 px-6 border border-base-500 
                        bg-[#3C3679] text-white">
                    <input type="radio" name="my-accordion-3" />
                    <div className="collapse-title font-semibold text-lg">
                        Is there customer support if I get stuck?
                    </div>
                    <div className="collapse-content text-md">
                        Absolutely. Our support team is available to assist you with onboarding, troubleshooting, and optimizing the platform for your business.
                        We also provide documentation, tutorials, and priority support for premium users.
                    </div>
                </div>

            </div>
        </section>
    )
}

export default FAQ

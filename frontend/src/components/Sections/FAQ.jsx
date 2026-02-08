import { useState } from 'react'

const FAQ_ITEMS = [
  {
    question: 'How long does a typical landscaping project take?',
    answer: "Project timelines vary depending on scope and complexity. A small garden redesign typically takes 2-4 weeks, while larger projects with hardscaping can take 6-12 weeks. We'll provide a detailed timeline during your initial consultation.",
  },
  {
    question: 'Do you offer maintenance services after installation?',
    answer: 'Yes, we offer comprehensive maintenance programs to keep your garden looking its best. Our services include regular pruning, weeding, fertilizing, and seasonal care. We can create a custom maintenance schedule tailored to your garden\'s needs.',
  },
  {
    question: 'What areas do you serve?',
    answer: 'We primarily serve London and the Home Counties. This includes Greater London, Surrey, Kent, Essex, and Hertfordshire. For projects outside these areas, please contact us to discuss availability.',
  },
  {
    question: 'Do you work with sustainable and eco-friendly materials?',
    answer: 'Absolutely. Sustainability is at the core of our design philosophy. We prioritize native plants, permeable paving materials, water-efficient irrigation systems, and organic maintenance practices. We can discuss eco-friendly options during your consultation.',
  },
  {
    question: 'What is included in the initial consultation?',
    answer: "During your free consultation, we'll visit your property to assess the space, discuss your vision and requirements, provide initial design ideas, and answer any questions. We'll also provide a rough estimate for your project based on the scope discussed.",
  },
  {
    question: 'Can you work with existing features in my garden?',
    answer: "Yes, we can incorporate existing features like mature trees, established structures, or sentimental plantings into our designs. We'll work with what you have while enhancing and complementing these elements with new design features.",
  },
]

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null)

  const handleToggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index)
  }

  return (
    <section className="faq" id="faq">
      <div className="faq-container">
        <div className="faq-header">
          <h2>Frequently Asked Questions</h2>
          <p>Everything you need to know about our landscaping services</p>
        </div>
        <div className="faq-list">
          {FAQ_ITEMS.map((item, index) => (
            <div
              key={index}
              className={`faq-item ${activeIndex === index ? 'active' : ''}`}
            >
              <button
                type="button"
                className="faq-question"
                onClick={() => handleToggle(index)}
              >
                {item.question}
                <i className="fas fa-chevron-down faq-icon"></i>
              </button>
              <div className="faq-answer">
                <p>{item.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ

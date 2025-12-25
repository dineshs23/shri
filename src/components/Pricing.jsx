
const plans = [
  {
    name: "Basic",
    price: "$10",
    period: "Free",
    features: [
      "Limited job matches",
      "Basic profile",
      "Community access",
      "Email support",
    ],
    highlighted: false,
  },
  {
    name: "Premium",
    price: "$29",
    period: "/month",
    features: [
      "High-match job recommendations",
      "Reverse job board access",
      "Priority visibility to companies",
      "Interview prep tools",
      "Priority support",
    ],
    highlighted: true,
  },
  {
    name: "Pro",
    price: "$49",
    period: "/month",
    features: [
      "Everything in Premium",
      "Dedicated career advisor",
      "Auto-apply system",
      "Salary negotiation insights",
      "24/7 support",
    ],
    highlighted: false,
  },
]


const Pricing = () => {
  return (
    <section className="py-24 text-center">
      <h2 className="text-5xl font-bold mb-16">Choose Your Plan</h2>


      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
        {plans.map((plan, index) => (
          <div
            key={index}
            className={`rounded-2xl p-8 border transition-all
              ${
                plan.highlighted
                  ? "border-black scale-105"
                  : "border-gray-300"
              }`}
          >
            <h3 className="text-2xl font-semibold mb-4">{plan.name}</h3>


            <div className="mb-6">
              <span className="text-4xl font-bold">{plan.price}</span>
              <span className="text-gray-500">{plan.period}</span>
            </div>


            <ul className="space-y-3 mb-8 text-left">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-2">
                  <span className="text-black">✔</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>


            <button
              className={`w-full py-3 rounded-xl font-semibold transition
                ${
                  plan.highlighted
                    ? "bg-black text-white"
                    : "border border-black"
                }`}
            >
              Get Started
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}


export default Pricing

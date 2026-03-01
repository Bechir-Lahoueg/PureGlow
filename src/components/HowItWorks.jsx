import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const steps = [
  {
    number: "01",
    title: "Répondez au questionnaire",
    description: "Quelques questions simples sur votre type de peau et vos préoccupations cutanées.",
    icon: "📝"
  },
  {
    number: "02",
    title: "Analyse intelligente",
    description: "Notre algorithme analyse votre profil pour identifier vos besoins spécifiques.",
    icon: "🔬"
  },
  {
    number: "03",
    title: "Recommandation personnalisée",
    description: "Recevez instantanément le produit le plus adapté à votre peau.",
    icon: "✨"
  }
];

const StepCard = ({ step, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="relative"
    >
      <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-beige-200">
        <div className="text-5xl mb-4">{step.icon}</div>
        <div className="text-sage-400 font-serif text-4xl font-bold mb-3">
          {step.number}
        </div>
        <h3 className="text-2xl font-serif font-semibold text-gray-900 mb-3">
          {step.title}
        </h3>
        <p className="text-gray-600 leading-relaxed">
          {step.description}
        </p>
      </div>
    </motion.div>
  );
};

const HowItWorks = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="comment-ca-marche" className="py-20 bg-beige-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 bg-sage-100 text-sage-600 rounded-full text-sm font-medium mb-4">
            Simple et efficace
          </span>
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-gray-900 mb-4">
            Comment ça marche ?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Trois étapes simples pour découvrir le soin parfait pour votre peau
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <StepCard key={index} step={step} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;

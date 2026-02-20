import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export default function FAQSection() {
  const faqs = [
    {
      question: 'How do I register as a player?',
      answer: 'Click the "Login" button in the navigation bar and authenticate using Internet Identity. Once logged in, you can create your player profile with your details, statistics, and video highlights.',
    },
    {
      question: 'Is the platform free to use?',
      answer: 'Yes! OWOOLAB IWE BALL is completely free for both players and scouts. We believe in democratizing football talent discovery and making opportunities accessible to everyone.',
    },
    {
      question: 'How do scouts find players?',
      answer: 'Scouts can use our advanced filtering system to search for players by position, age, nationality, and rating. They can also browse featured players and view detailed profiles with statistics and performance metrics.',
    },
    {
      question: 'What information should I include in my player profile?',
      answer: 'Include your full name, position, age, nationality, and any relevant statistics. The more detailed your profile, the better your chances of being discovered by scouts.',
    },
    {
      question: 'How is my data protected?',
      answer: 'We use Internet Identity for secure authentication, and all data is stored on the Internet Computer blockchain. Your information is encrypted and only accessible to authenticated users.',
    },
    {
      question: 'Can I update my profile after registration?',
      answer: 'Yes, you can update your profile information at any time through your dashboard. Keep your profile current to maximize your visibility to scouts.',
    },
    {
      question: 'How many countries does the platform cover?',
      answer: 'OWOOLAB IWE BALL is a global platform with players and scouts from over 45 countries. We are continuously expanding our reach to connect talent worldwide.',
    },
    {
      question: 'What happens after a scout contacts me?',
      answer: 'When a scout shows interest, you will be notified through the platform. You can then communicate directly to discuss opportunities such as trials, training programs, or contracts.',
    },
  ];

  return (
    <section className="bg-muted/20 py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">
              Frequently Asked <span className="text-pitch-green">Questions</span>
            </h2>
            <p className="text-muted-foreground">
              Find answers to common questions about our platform
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="rounded-lg border border-border bg-card px-6 shadow-sm"
              >
                <AccordionTrigger className="text-left font-semibold hover:text-pitch-green hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}

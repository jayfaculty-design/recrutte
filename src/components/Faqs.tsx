import { useState } from "react";
import { BiChevronDown, BiChevronUp } from "react-icons/bi";

const faqs = [
  {
    id: 1,
    title: "How do I create an account on Recrutte?",
    content:
      'Creating an account is simple. Just click on the "Sign Up" button at the top of the page, enter your details, and follow the prompts to set up your profile.',
  },
  {
    id: 2,
    title: "How do I apply for a job on Recrutte?",
    content:
      'To apply for a job on Recruit, start by creating an account. Simply click "Sign Up" at the top, fill in your details, and follow the steps to complete your profile setup.',
  },
  {
    id: 3,
    title: "Can I save jobs to apply for later?",
    content: `Yes, most job recruitment platforms like Recruit offer a "Save Job" feature, allowing you to bookmark jobs for easy access later. You can simply click the save icon on job listings to review or apply to them when you're ready.`,
  },
  {
    id: 4,
    title: "Can I update or change my profile information?",
    content: `Yes, you can easily update or change your profile information. Just log into your account, head to your profile settings, and make the necessary edits. Be sure to save any changes so your updated details are reflected on your profile.`,
  },
  {
    id: 5,
    title: "Is my personal information secure on Recrutte?",
    content: `Yes, Recruit takes measures to keep your personal information secure. They follow data protection laws and won’t share your data with third parties without your consent, except where legally required.`,
  },
];
const Faqs = () => {
  const [showFaqId, setShowFaqId] = useState(0);

  const toggleFaq = (id: number) => {
    setShowFaqId((prevId) => (prevId === id ? 0 : id));
  };

  return (
    <section className="py-20 px-10">
      <div className="flex justify-between">
        <h1 className="text-4xl text-russian-violet font-medium">
          Frequently asked questions
        </h1>

        <div className="flex flex-col gap-5 w-[70%]">
          {faqs.map((faq) => {
            const isOpen = showFaqId === faq.id;
            return (
              <div
                role="button"
                className="cursor-pointer flex flex-col gap-5 bg-gray-200 hover:bg-gray-300 py-5 px-5 text-russian-violet font-medium rounded-2xl text-left transition-all ease-in-out duration-300"
                key={faq.id}
                onClick={() => toggleFaq(faq.id)}
              >
                <div className="flex items-center justify-between">
                  <p>{faq.title}</p>
                  {isOpen ? (
                    <BiChevronUp className="text-2xl" />
                  ) : (
                    <BiChevronDown className="text-2xl" />
                  )}
                </div>
                {isOpen && (
                  <p className={` text-russian-violet/70`}>{faq.content}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Faqs;

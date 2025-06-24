import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function SubscribePage() {
  const handleContact = () => {
    // Example: open mail or WhatsApp
    window.open("mailto:bcdchannel990@gmail.com?subject=Subscription Inquiry");
    // Or for WhatsApp:
    // window.open("https://wa.me/91XXXXXXXXXX?text=Hi, I'm interested in your contest platform subscription", "_blank");
  };

  const plans = [
    { title: "1 Month", price: 5000, highlight: false },
    { title: "3 Months", price: 8000, highlight: true },
    { title: "6 Months", price: 12000, highlight: false },
    { title: "1 Year", price: 15000, highlight: true },
  ];

  return (
    <ScrollArea className="min-h-screen bg-gradient-to-b from-black via-zinc-900 to-neutral-900 px-6 py-16 text-white">
      <div className="max-w-5xl mx-auto space-y-10 text-center">

        <h1 className="text-4xl font-extrabold">Get a Subscription</h1>
        <p className="text-white/80 text-lg max-w-2xl mx-auto">
          Unlock advanced features and host premium contests for your organization. Choose a plan below and contact us to subscribe manually.
        </p>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-8">
          {plans.map((plan, i) => (
            <Card
              key={i}
              className={`p-6 border border-white/20 rounded-2xl backdrop-blur-md shadow-xl bg-white/10 text-white ${
                plan.highlight ? "border-violet-500 ring-1 ring-violet-500" : ""
              }`}
            >
              <h2 className="text-2xl font-bold mb-2">{plan.title}</h2>
              <p className="text-3xl font-extrabold text-pink-400 mb-4">₹{plan.price}</p>
              <p className="text-sm text-white/70">Includes organizer features like branded contests, analytics, participant filtering and more.</p>
            </Card>
          ))}
        </div>

        {/* Contact Button */}
        <div className="pt-10">
          <Button
            onClick={handleContact}
            className="bg-gradient-to-r from-violet-700 to-pink-600 hover:from-pink-600 hover:to-violet-700 px-8 py-4 text-lg rounded-full shadow-md transition hover:scale-105"
          >
            📞 Contact Vendor to Subscribe
          </Button>

          <p className="text-sm text-white/60 mt-3">
            Once you reach out, you’ll receive payment instructions and subscription activation manually.
          </p>
        </div>
      </div>
    </ScrollArea>
  );
}

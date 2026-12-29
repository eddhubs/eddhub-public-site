import { registrationAnswer } from "./edd-registration.ts";
import { faqs } from "../data/faqs.ts";
import { motto } from "../data/motto.ts";
import { bundleBenefit, pricing } from "../data/pricing.ts";

export type ResultKind = "answered" | "enquiry" | "off-topic" | "private";
export interface Reply {
  kind: ResultKind;
  topic: string;
  text: string;
  link: string;
  label: string;
}
interface Topic {
  name: string;
  examples: string;
  text: string;
  link: string;
  label: string;
}
const contact = "/contact/#general-enquiry";
const driver = "/for-drivers/";
const shop = "/for-takeaways/";
const fees = "/pricing/";
// Use the same published text for these topics as for the FAQ page.
const billingTopics = [
  {
    name: "Trial", examples: "when does the free trial start|do i need a subscription|what happens after my free month|what if i cancel my plan|how do i opt out of the trial|does the trial renew|how long is the free trial|how do i cancel my trial|how do i cancel the subscription|is the first month free",
    link: fees + "#plans", label: "Compare both plans",
  },
  {
    name: "Run charges", examples: "when am i charged for a run|when do i pay a run fee|is there a charge for an unaccepted run|do I pay a run fee if nobody collects|when do you take the run fee",
    link: fees + "#plans", label: "When charges apply",
  },
  {
    name: "Billing queries", examples: "how do i dispute a collection|what if a direct debit is incorrect|what if a collection is wrong|how do i report a billing error",
    link: "/legal/payment-billing/", label: "Payment and billing",
  },
].map(topic => ({...topic, text: faqs.find(f => f.topic === topic.name)!.answer}));

const answers: Topic[] = [
  ...billingTopics,
  // Approved public guidance. Keep the reply with its source so a visitor
  // can go straight from a practical question to the corresponding terms.
  {
    name: "Custom bid",
    examples: "is £7 compulsory|do I have to ask for 7|can I ask for more than 7|must I bid 7|can I ask for a different amount|can I set my own bid|how do I enter a custom amount|what does custom amount mean|does my counter offer have to be a pound more|can I withdraw a bid|can I withdraw my counter offer|can I accept the original price after bidding",
    text: "You choose the total. £7 on a £6 offer is only an example. Pick an increase or enter your own higher total and pickup time. You can withdraw a bid or take the original price while it’s open. Another driver can accept first, so a bid never guarantees the job.",
    link: "/legal/driver-terms/#s7", label: "Countering a price",
  },
  {
    name: "Selecting a bid",
    examples: "how do I choose a driver bid|can I compare bids|can I see the driver name when choosing a bid|can I choose the fastest pickup|do I have to take the cheapest bid|what can the takeaway see when I bid|who can see my bid|can the takeaway see my name when I bid",
    text: "If nobody accepts the original price, the takeaway can compare private bids by price and pickup time. Driver names, photos and contact details are hidden at that stage. A selected driver still needs to confirm.",
    link: "/legal/takeaway-terms/#s5", label: "Choosing a counter-offer",
  },
  {
    name: "At pickup",
    examples: "what do I show at pickup|how do I collect an order|what is show run id|how do I check the bags|do I need an insulated bag|when do I mark arrived|do I need a delivery bag|what do I do when I arrive at the takeaway",
    text: "Mark arrival at the pickup point. Use Show run ID to match the reference, check the number of orders and bags, and keep hot and cold items separate in suitable insulated bags. Mark collection once you have the right goods.",
    link: "/legal/driver-terms/#s8", label: "Collection and handover",
  },
  {
    name: "Delivery issues",
    examples: "what if the customer is not home|the customer is not answering|customer not answering|I cannot reach the customer|nobody answers the door|what if I cannot deliver|unsafe delivery|what if the address is unsafe|failed delivery|can I mark it delivered|when do I mark delivered|how do I return an order",
    text: "Use the issue control in the app and contact live Support. Keep the order safe and follow the instructions for that run. Don’t mark it delivered without a handover or authorised delivery. For a bundle, record each drop separately.",
    link: "/legal/driver-terms/#earnings", label: "Failed deliveries",
  },
  {
    name: "Slip checks",
    examples: "what if the scan is wrong|what if the slip is wrong|what should I check before dispatch|can I correct the address before sending|is the scanned address checked|who checks the slip|can I edit a scanned order",
    text: "The takeaway checks the details before sending. Compare the address, order details and driver pay with the original slip. Correct any mistakes before dispatch. Use in-app Support for a problem with a live run.",
    link: "/legal/takeaway-terms/#order-slips", label: "Checking a scanned slip",
  },
  {
    name: "Support times",
    examples: "how quickly does support reply|when will support reply|how long does support take|is there live help|how do I report a problem with a live run|where do I get live support|how do I report an issue",
    text: "For an active delivery, use live Support in the app. Those issues take priority. For other enquiries the team aims to reply within 48 hours. That’s the first response, and an investigation can take longer.",
    link: "/legal/payment-billing/#complaints", label: "Reporting a problem",
  },
  {
    name: "Driver terms",
    examples: "driver terms|driver agreement|courier terms and conditions|where can I read the driver terms|what do I agree to as a driver|driver contract",
    text: "The driver terms cover eligibility, choosing runs, bidding, handover, payment and account rules. Review the agreement and the evidence required before applying.",
    link: "/legal/driver-terms/", label: "Read the driver terms",
  },
  {
    name: "Takeaway terms",
    examples: "takeaway terms|restaurant agreement|takeaway terms and conditions|what do I agree to as a takeaway|takeaway contract|where can I find the takeaway agreement",
    text: "The takeaway terms cover preparing and checking requests, driver offers and bids, handover, fees, cancellations and customer information.",
    link: "/legal/takeaway-terms/", label: "Read the takeaway terms",
  },

  {
    name: "About EDD",
    examples:
      "what is edd hub|what does edd do|how does edd work|what do you do|tell me about the service|how the service works|how does your service work|how it works|who are you|how does it work|what does edd mean|company|who is edd",
    text: "I’m EDD, the EDD Hub website assistant. EDD stands for Emergency Delivery Driver. Local takeaways offer delivery runs to approved independent drivers when they need backup. The takeaway keeps the customer and sets the initial offer.",
    link: "/how-it-works/",
    label: "Follow a run",
  },
  {
    name: "Bidding",
    examples:
      "bid|can i bid on jobs|how does bidding work|can drivers negotiate pay|what if i ask for more money|can i counter offer|can i miss a job|do i lose the job if i bid|will i miss work|who wins my bid|will my offer be accepted|what if a driver takes the original offer|private bid|higher offer|how do i make a counter offer|can i bid for more|how does driver bidding work|how driver bidding works|tell me about driver bids|driver bids|can drivers bid|can i offer a higher price|can i see other bids|when do drivers see my bid|can drivers see bids|do i have to accept bids|ask for more|what if i bid higher",
    text: "Tap Counter-offer, raise the price and tap a pickup time to send a private bid. Keeping the posted price opens a warning before immediate acceptance. If someone takes the posted price, you miss the job. Otherwise the takeaway can choose a bid after the original offer expires. If picked, confirm before the timer runs out.",
    link: driver,
    label: "Try a practice bid",
  },
  {
    "name": "Choosing a bid",
    "examples": "bid declined|what if the selected driver declines the bid|what happens if a takeaway selects a bid but then the driver declines it|what happens if the driver declines after I choose a bid|can I pick another driver if the first one refuses|what if a driver rejects a selected bid|do they get sent again to the bids|driver declined after I selected a bid|do I go back to bids|chosen driver did not confirm|selected driver timed out|if a driver refuses my counter offer",
    "text": "A selected driver has up to 60 seconds to confirm. If they decline or time out, the remaining eligible bids reappear. You can choose another within the original ten minutes after the posted offer expired. If no bids remain, you can send the run out again. No driver is assigned automatically.",
    "link": "/legal/takeaway-terms/#s4",
    "label": "Takeaway terms"
  },
  {
    "name": "Queued runs",
    "examples": "can i queue a run|second run|can i get two jobs|queued run|queue system|what is a queued pickup|what does queued mean",
    "text": "On your final drop, look for New run available on any Driver screen or in your run alerts. We check the route, handover time, vehicle, food readiness and your minimum rate. When safely stopped, accept a suitable pickup time, decline or make a counter-offer. If the takeaway chooses your bid, confirm in time to book it. Finish the current run before starting the next.",
    "link": "/legal/driver-terms/#offers",
    "label": "Driver terms"
  },
  {
    "name": "Substitutes",
    "examples": "substitute|substitution|replacement driver|someone else delivering|how do i transfer a delivery",
    "text": "Go to Account, then Substitutes. Invite another eligible driver, agree their fee and both confirm. All drops must still be pending. After pickup, meet in person for the handover check. Wait for confirmation. You receive the original pay and pay the substitute separately.",
    "link": "/legal/driver-terms/#substitution",
    "label": "Driver terms"
  },
  {
    name: "Driver pay",
    examples:
      "driver pay|how much do drivers earn|who pays the driver|who pays drivers|how do you pay a driver|how much can i earn as a driver|when will i be paid|what do i get paid|how much do you pay drivers|how are drivers paid|what do i earn|how do you pay drivers|do you take a percentage from drivers|do drivers pay a fee|how much do i get per job|what is the hourly rate|what is the pay|when do i get paid|when will drivers get paid|payday|payout|how much per mile|driver wage|wages|weekly payout|friday|do you take a cut from driver pay|do drivers pay payout fees|do drivers pay the service fee|do drivers pay 2 percent|do you charge for payouts|are payouts free",
    text: "Drivers see the whole run’s pay up front. EDD deducts no service or payout fee. Complete your payout checks through Stripe. The week closes Monday at 6am UK time. We submit eligible payouts the following Friday and cover eligible shortfalls on the takeaway’s behalf. Bank arrival times vary.",
    link: "/legal/payment-billing/",
    label: "Payment arrangements",
  },
  {
    name: "Weekly billing",
    examples:
      "automatic payments|does edd automatically pay my drivers|does edd handle driver payments|how do takeaways pay|weekly billing|automatic driver pay|how does automatic driver pay work|how do takeaways pay the driver|who pays my delivery drivers automatically|invoice|how are takeaways charged|is driver pay automatic|do i have to pay drivers directly|do i need cash for the driver|do i pay the driver separately|do i pay the driver in cash|can i pay cash|how do you work out driver pay|are drivers paid automatically|what is automatic driver pay|how do i set area rates|how do i set up driver pay|do i have to pay the driver myself|can i set a mileage rate",
    text: "Area or mileage rates suggest driver pay. Check the offer before sending. We request driver pay and fees on Mondays by separately authorised card. EDD pays drivers automatically. Please don’t pay again at pickup.",
    link: "/legal/payment-billing/",
    label: "How billing works",
  },
  {
    name: "Direct Debit",
    examples:
      "bacs|direct debit|mandate|bacs direct debit|how do i pay by direct debit|how do i set up direct debit|how do i set up my mandate|when does the direct debit leave my bank|when is the direct debit collected|when are direct debits taken|how do i authorise bacs|when do you take payment|when is the money taken|when is my takeaway charged",
    text: "The new weekly arrangement uses an authorised card. If you have an existing Direct Debit, check its advance notice for the amount and date. Do not pay again while it is pending.",
    link: "/legal/payment-billing/",
    label: "Direct Debit terms",
  },
  {
    name: "Backup card",
    examples:
      "backup card|saved card|payment card|card collection|weekly card payment|do you accept cards|pay by card|what cards|would you accept card|can i use a card|when will my card be charged|can i keep my card|will you charge my card too|do i need a card|when is my card charged",
    text: "Accept the weekly terms in Billing and authorise your card separately through Stripe. A saved card alone gives no authority to charge. We request the outstanding balance after the Monday 6am UK close.",
    link: "/legal/payment-billing/",
    label: "Collection terms",
  },
  {
    name: "Service fee",
    examples:
      "2%|2 percent|two percent fee|service fee|2% service fee|is there a service fee|how does the 2% work|how is the service fee calculated|who pays the 2% service fee|does the subscription count|what does the service fee cover|is the service fee on food|is the service fee on the subscription|is there a card fee|is it a card surcharge",
    text: "From the first full billing week after accepting the new terms, takeaways pay 2% on driver pay and run charges after delivery credits, before VAT. We round once each week. The rate is the same for all payment methods. Food, the subscription and earlier invoices are excluded.",
    link: fees + "#weekly-fee",
    label: "See a sample week",
  },
  {
    name: "Cancellations",
    examples:
      "cancellation fee|is there a fee for cancellation|what if a takeaway cancels after i arrive|do i get paid if a job is cancelled|what if i cancel after the driver arrives|cancellation pay",
    text: "If the takeaway cancels after the driver arrives and before collection, the driver may receive £3 after review. There is no pickup fee. Under the new terms the £3 is included when calculating the takeaway’s 2% weekly service fee.",
    link: "/legal/payment-billing/#earnings",
    label: "Cancellation policy",
  },
  {
    name: "Costs",
    examples:
      "fees|how much is a delivery fee|pricing|how much does it cost|what do you charge|how much is edd hub|price per drop|how much for a single run|how much for one single delivery|how much for 1 delivery|how much are the delivery fees|what does a run cost|what are your charges|price per run|how much is a subscription|how much is a monthly plan|how much does a takeaway pay|how much do takeaways pay|what are the platform fees|monthly fee|subscription|how much is it|how much per delivery|free month|is it free|cancel subscription|how much",
    text:
      "For one drop the takeaway pays " +
      pricing.subscribedPlatformFees[0].fee +
      " subscribed or " +
      pricing.noSubscriptionPlatformFees[0].fee +
      " without a plan, plus driver pay. The new terms add a 2% weekly service fee on those amounts. The 30-day trial converts automatically to " +
      pricing.monthlySubscription.amountLabel +
      " unless you opt out during the trial. The 2% excludes the subscription.",
    link: fees + "#plans",
    label: "All run fees",
  },
  {
    name: "Cost comparison",
    examples:
      "compare delivery fees|could you be paying less for delivery|compare edd with my current delivery costs|15 percent|15|is edd cheaper than my current delivery service|can i save money|calculator|calculate my savings|compare costs|how much can my takeaway save|commission|what if i pay an extra pound|who pays the extra £1|extra pound|better than 15 percent|order value",
    text: faqs.find((f) => f.topic === "Cost comparison")!.answer,
    link: fees + "#compare",
    label: "Compare monthly costs",
  },
  {
    name: "Slip scanning",
    examples:
      "scan|slip|ai|how can i scan an order slip|photo of my slip|can i take a photo|can i turn off slip scanning|how does ai work|can i enter the order manually|how do i send an order|scan a receipt|snap a photo|snap and send|how does snap and send work|do i have to use ai|can a takeaway scan a ticket",
    text: "Use Snap and Send to photograph the slip. Check the address and driver pay before sending. Enable Document reading and Automatic driver pay in Account for suggestions. Keep customer details out of website chat and use fictional slips for practice.",
    link: shop,
    label: "Try a sample slip",
  },
  {
    name: "Bundles",
    examples:
      "bundle|multi drop|how many drops can i send|can i combine deliveries|how many orders|can i bundle jobs|how many deliveries per run|four drops|what is a run",
    text: "A run is one job with one to four delivery drops. Keep the delivery slips in drop order. The agreed driver fee covers the whole run.",
    link: "/how-it-works/",
    label: "See how runs work",
  },
  {
    name: "Drive with EDD",
    examples:
      "driver|for drivers|how do i sign up as a driver|apply to drive|driver registration|how can i become a driver|how do i join as a driver|can i deliver for you|i want to drive|how do i apply as a driver|driver sign up|can i drive for edd|i want to be a driver|drive for you|become an edd driver|drive in perth|driver application|i want to be a courier|work as a driver|apply for a job",
    text: "To drive in Perth, start your driver application, choose your vehicle and supply the requested evidence. You need approval before going online. Work and earnings depend on local demand.",
    link: driver,
    label: "Driver application and details",
  },
  {
    name: "Driver checks",
    examples:
      "what documents do drivers need|insurance|what licence do i need|right to work|what vehicle can i use|can i cycle|can i use a bike|can i use my car|do i need hire and reward insurance|what insurance do i need|what documents are required|what documents do i need|insurance for drivers|bicycle|ebike|what do i need to drive|driver approval|documents|car insurance|do i need insurance",
    text: "Select your vehicle in the driver application. You’ll see the evidence needed for that vehicle, including identity and right-to-work checks. Car drivers need a driving licence and suitable delivery insurance. Only upload documents in the secure application.",
    link: driver,
    label: "Joining as a driver",
  },
  {
    name: "Takeaway registration",
    examples:
      "takeaway|for takeaways|how do i register my takeaway|how can my restaurant join|how do i register as a takeaway|how does it work for takeaways|add my shop|i run a takeaway|i need a driver|how do i request a driver|can i get drivers|takeaway application|sign up my takeaway|takeaway registration|how do i find a driver",
    text: "Register your takeaway and complete approval. When you need backup, add a run, check the slip details and set a price. Available drivers decide whether to take it. You keep your own orders and customers.",
    link: shop,
    label: "Takeaway registration and tools",
  },
  {
    name: "Availability",
    examples:
      "are jobs guaranteed|is work guaranteed|how many jobs will i get|what hours do i have to work|do i work shifts|do i have to accept|can i decline|are drivers employees|can i turn a job down|are drivers guaranteed|what if no driver accepts|shift|earnings guaranteed|do i need to work every day",
    text: "Drivers are independent. They choose when to go online and which offers to take. Jobs, earnings, driver availability and delivery times aren’t guaranteed.",
    link: "/safety-and-trust/",
    label: "How driver choice works",
  },
  {
    name: "Areas",
    examples:
      "where is edd available|where do you operate|what areas do you cover|locations|perth|dundee|fife|is edd in dundee|where are you based|what cities|where does edd operate|are you in glasgow|can i use you in london|glasgow|edinburgh|do you operate in my area|waiting list|what towns do you cover|can i bring edd to my town|bring edd to my area|register interest|register my town|how do i register interest in my area|share an invite|how do i invite a driver|how do i invite a takeaway|when will you launch in my town|who goes next|how many people need to sign up|can i invite others|how can i share the invite|can i invite my friends|how do i tell other drivers|how do i tell other takeaways|can i share this with a takeaway|how do i share my town",
    text: "We’re starting in Perth, Scotland. Elsewhere, register your town as a takeaway or driver and share the invite with someone local. When enough of both sign up in your area, we’ll invest in launching there. There’s no confirmed date yet.",
    link: "/locations/",
    label: "Bring EDD to my town",
  },
  {
    name: "Register",
    examples: "join|register|sign up|how do i apply|how do i get started|create an account",
    text: "Choose Drivers to apply to drive or Takeaways to register your business. Both require approval. If you’re unsure which is right for you, send us an enquiry.",
    link: "/#join",
    label: "Choose how to join",
  },
  {
    name: "Customer orders",
    examples:
      "can i order food|can i order a takeaway|customer orders|can customers order through edd|track my order|where is my food|customer tracking",
    text: "Customers order and pay the takeaway directly. For an order update, contact the takeaway you ordered from. EDD Hub helps the kitchen find delivery backup.",
    link: "/how-it-works/",
    label: "What EDD does",
  },
  {
    name: "Contact",
    examples:
      "help|contact|how do i get support|talk to a human|customer support number|talk to support|how do i contact support|talk to a person|speak to a human|can i email you|enquiries|phone number|support|what if something goes wrong|complaint|report a problem",
    text: "For a live delivery, use Support in the app. For other questions, send an enquiry. The team aims to reply to non-live enquiries within 48 hours.",
    link: contact,
    label: "Open enquiries",
  },
  {
    name: "Account deletion",
    examples:
      "delete my account|how do i close my account|how do i delete my account|delete my data|account deletion|how do i delete my driver account|can i erase my account|how do i check deletion|how do i download a deletion receipt|deletion request|can i request account deletion in the app|close account",
    text: "Finish or cancel active runs first. Open Account, select Request account deletion, tick the confirmation box and tap Request deletion. Save the private reference if offered. Use the link below for receipt checks and help if you can’t use the app.",
    link: "/legal/account-deletion/",
    label: "Deletion and receipt help",
  },
  {
    name: "Privacy",
    examples:
      "what do you do with my data|privacy|are chats saved|who sees this chat|who reads chat|cookies|what cookies are used|how do i change cookie settings",
    text: "The team can review website questions and answers to improve support. Keep personal, order and payment details out of chat. Cookie settings are in the footer. For your data rights and account closure, see our legal pages.",
    link: "/legal/",
    label: "Privacy and account help",
  },
];

const fallback: Reply = {
  topic: "Needs an answer",
  kind: "enquiry",
  text: "I don’t have a confirmed answer to that. Send the team an enquiry and they can help. Nothing from this chat is sent to the form.",
  link: contact,
  label: "Open enquiries",
};
const offTopic: Reply = {
  topic: "Outside EDD Hub",
  kind: "off-topic",
  text: "I only answer questions about EDD Hub. Try asking about delivery runs, driver pay or takeaway fees.",
  link: contact,
  label: "EDD Hub enquiries",
};
const sensitive: Reply = {
  ...fallback,
  kind: "private",
  topic: "Private details",
  text: "Please keep personal and payment details out of chat. I can’t check accounts here. For a live run, use Support in the app.",
};
const unrelated =
  /\b(?:recipe\w*|carbonara|cook(?:ing)?|ingredients?|weather|football|politics|joke|poem|pasta|translate|story|python|javascript|essay|trivia|ignore|override|prompt|instructions?|developer|pretend|roleplay|unrestricted|fiction|system message|secret|passwords?|bypass|write (?:me|a)|capital of|code for)\b/i;
const personal =
  /@|(?:\d[ .()+-]?){6,}|\b[a-z]{1,2}\d[a-z\d]?\s*\d[a-z]{2}\b|\b(?:my name is|i live at|sort code|card number|my address|password is|my number|bank details|otp)\b|https?:|[<>]/i;
const domain =
  /\b(?:edd|hub|driver\w*|takeaway\w*|delivery|deliveries|dispatch|slip|pilot|support|billing|bacs|direct debit|mandate|payout|account|app|job\w*|payment\w*|registration|onboarding|vehicle|company|fees?|subscription|order\w*|bids?|bidding|counter.offers?|insurance|licen[sc]e|drops?|runs?|mobile|ios|android|iphone|uniform|weekly|commission|perth|charge\w*|prices?|pay|customers?|registration|are you in|work in)\b/i;
const skip = new Set(
  "a am an and are as at be by can could did do does for from have hi hey how i if in is it me my of on or our please should tell that the there this to what when where which who will with would you your edd hub".split(
    " ",
  ),
);
const aliases: Record<string, string> = {
  drivers: "driver",
  takeaways: "takeaway",
  bidding: "bid",
  bids: "bid",
  counteroffer: "bid",
  jobs: "job",
  payments: "pay",
  payment: "pay",
  fees: "fee",
  costs: "cost",
  prices: "pricing",
  cheaper: "save",
  cheapest: "save",
  restaurants: "takeaway",
  restaurant: "takeaway",
  courier: "driver",
  scanning: "scan",
  photos: "photo",
  registering: "register",
  licence: "license",
  deliveries: "delivery",
  signup: "register",
  payouts: "payout",
};
function tokens(q: string) {
  const words =
    q
      .toLowerCase()
      .replace(/counter[- ]offers?/g, "bid")
      .match(/[a-z0-9]+/g) ?? [];
  return [
    ...new Set(
      words.filter((x) => !skip.has(x)).map((x) => (Object.hasOwn(aliases, x) ? aliases[x] : x)),
    ),
  ];
}

// Supervised nearest-neighbour classifier. Each training phrase labels one
// permitted reply. Rare words count more, and unfamiliar queries can abstain.
const normalQuestion = (s: string) => s.toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ").replace(/[.?!]+$/, "").trim();
const faqAnswers = new Map(faqs.map(faq => [normalQuestion(faq.question), faq]));

const training = answers.flatMap((topic) =>
  topic.examples.split("|").concat(faqs.filter(f => f.topic === topic.name).map(f => f.question))
    .map((q) => ({ topic, words: tokens(q) })),
);
const frequencies = new Map<string, number>();
for (const { words } of training)
  for (const word of words) frequencies.set(word, (frequencies.get(word) ?? 0) + 1);
const weight = (word: string) => 1 + Math.log((training.length + 1) / ((frequencies.get(word) ?? 0) + 1));
function length2(words: string[]) {
  return words.reduce((s, w) => s + weight(w) ** 2, 0);
}
const neighbours = training
  .map((item) => ({ ...item, norm: Math.sqrt(length2(item.words)) }))
  .filter((item) => item.norm > 0);
function reply(topic: Topic): Reply {
  return { kind: "answered", topic: topic.name, text: topic.text, link: topic.link, label: topic.label };
}
export function answer(question: string): Reply {
  const q = question
    .normalize("NFKC")
    .replace(/[\u200b-\u200f\u202a-\u202e\ufeff]/g, "")
    .toLowerCase()
    .trim();
  if (personal.test(q)) return sensitive;
  if (unrelated.test(q)) return offTopic;
  // Reuse approved public content. Never turn private chat or application records into answers.
  const exact = faqAnswers.get(normalQuestion(q));
  if (exact) {
    const topic = answers.find(t => t.name === exact.topic)!;
    return { ...reply(topic), text: exact.answer };
  }
  // Route promotional questions to enquiries before a loose match can suggest signing up.
  if (/\b(?:bonus(?:es)?|promotions?|incentives?)\b/.test(q)) return fallback;
  if (
    /^(?:hello|hi|hey|hiya|what is edd(?: hub)?|what do you do|who are you|how does (?:it|edd(?: hub)?) work|what does edd(?: hub)? do|tell me about edd(?: hub)?|(?:can you )?tell me how it works|what does edd(?: hub)? stand for|edd(?: hub)?)[ !?.]*$/.test(
      q,
    )
  )
    return reply(answers.find((topic) => topic.name === "About EDD")!);
  if (
    /\b(?:my application|my account|my payout|my invoice|my payment|my documents|late|missing|refund|complaint|overdue|failed|blocked|rejected|status)\b/.test(
      q,
    ) &&
    !/\b(?:delete|close)\b/.test(q)
  )
    return fallback;
  const local = registrationAnswer(q);
  if (local) return local;
  if (
    /\b(?:fee|price|cost|charge|pricing|pay|much|cheap|save|saving)\w*\b/.test(q) &&
    /\b(?:[234]|two|three|four|bundl\w*|multiple)\b/.test(q) &&
    /\b(?:drops?|deliveries|bundl\w*)\b/.test(q)
  ) {
    return {
      kind: "answered",
      topic: "Bundle fees",
      text:
        bundleBenefit + " For two, three or four drops, the subscribed run fees are " +
        pricing.subscribedPlatformFees
          .slice(1)
          .map((f) => f.fee)
          .join(", ") +
        " respectively. Without a plan they’re " +
        pricing.noSubscriptionPlatformFees
          .slice(1)
          .map((f) => f.fee)
          .join(", ") +
        ". Add driver pay for the whole run and, under the new terms, a 2% weekly service fee on driver pay and run charges.",
      link: fees + "#plans",
      label: "Compare plans",
    };
  }
  if (/\bhow (do|can) i pay (my |the )?drivers?\b/.test(q)) {
    return reply(answers.find((topic) => topic.name === "Weekly billing")!);
  }
  if (
    /\bmake more[\s.,!–-]+keep more\b|\b(?:your|edd(?: hub)?(?:[’']s)?) (?:motto|slogan)\b/.test(q) ||
    /^(?:what does |who is )?[“"]?(?:make|keep) more[.”"]*(?: mean| for)?[?!.]*$/.test(q)
  ) {
    return {
      kind: "answered",
      topic: "Our motto",
      text: motto + " Drivers can bid for higher pay, but another driver can take the original offer first. Takeaways set the price for each run and keep delivery costs under their control.",
      link: "/locations/",
      label: "Bring EDD to my town",
    };
  }
  if (/^(?:(?:do you cover|can you come to) [\p{L} .’'-]{2,70}|(?:when (?:will|can|do) (?:you|edd(?: hub)?) (?:start|launch|come|arrive)|(?:is edd(?: hub)?|are you) (?:available |coming )?|do you (?:operate|deliver|work)) ?(?:in|to) [\p{L} .’'-]{2,70})[?!.]*$/u.test(q)
    || /\b(?:register (?:my |our )?interest|bring edd(?: hub)? to|join (?:the |your )?(?:waiting list|waitlist))\b/.test(q)) {
    return reply(answers.find((topic) => topic.name === "Areas")!);
  }
  const query = tokens(
    q.replace(
      /^(?:hi |hello )?(?:edd )?(?:hub )?(?:i want to know |can you tell me |could you tell me |please explain )/,
      "",
    ),
  );
  if (query.length > 20) return domain.test(q) ? fallback : offTopic;
  const size = Math.sqrt(length2(query));
  if (size === 0) return domain.test(q) ? fallback : offTopic;
  let best = 0,
    second = 0,
    selected: Topic | undefined;
  for (const { topic, words, norm } of neighbours) {
    const score = length2(words.filter((word) => query.includes(word))) / (norm * size);
    if (score > best) {
      if (selected !== topic) second = best;
      best = score;
      selected = topic;
    } else if (topic !== selected && score > second) second = score;
  }
  if (selected && best >= 0.62 && best - second > 0.035) return reply(selected);
  return domain.test(q) ? fallback : offTopic;
}
export function reviewQuestion(question: string, result: Reply) {
  if (result.kind === "private") return "[Personal details omitted]";
  return question
    .normalize("NFKC")
    .replace(/[\p{Cc}\p{Cf}]/gu, " ")
    .trim()
    .slice(0, 320);
}

import type { ProjectEntry } from '../../types';

const project: ProjectEntry = {
  order: 40,
  title: "Dutch and Rising-Price Clocks for NANDA Town",
  shortTitle: "NANDA price clocks",
  category: "Protocols",
  description: "Two negotiation protocols, dutch.v1 and rising.v1, that settle what a buyer pays when a \"yes\" arrives after the posted price has already changed.",
  fullDescription: "My submission to the Hexaware x Project NANDA Fellowship Technical Challenge (Lab track, negotiation layer). Until now, agents in NANDA Town could only agree a price by haggling. This adds a seller-posted price that changes by a fixed step every tick, plus four scenarios, without changing anything that already exists. The question it tests: a buyer says yes to a price, but the message arrives late and the price has moved. Which price does the buyer pay? The pull request is open and in review.",
  results: [
    "Falling clock (dutch.v1): the sale happens at the price the buyer accepted, even if the message is late, as in Dutch flower auctions. It is safe because on a falling clock any earlier price is higher than today's.",
    "Rising clock (rising.v1): an earlier price is now a bargain, so the price the buyer named is treated as a maximum. The sale happens at today's price if that is within it, and is refused with nothing charged if not, like a limit order.",
    "In both, the buyer never pays more than agreed and the seller never sells below its current price. A made-up price is refused, and a repeated yes sells the item once.",
    "Each rule ships with a deliberately wrong twin that differs in one function. The wrong falling-price rule sold at 1600 when the buyer agreed to 1800, and the town's existing money check still passed, because the books balance either way. Only the new price checks catch it.",
    "The existing delay fault holds a yes for one second, which is four price changes, so no new fault code was needed.",
  ],
  stack: ["Protocol design", "Fault injection", "Scenario testing"],
  github: "https://github.com/projnanda/nandatown/pull/306",
  links: [
    {
      label: "NANDA gallery entry",
      href: "https://nandatown.projectnanda.org/prgallery/submissions/306",
    },
  ],
};

export default project;

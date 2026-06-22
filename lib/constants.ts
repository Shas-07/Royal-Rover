export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Ecosystem", href: "#ecosystem" },
  { label: "DeFi Academy", href: "#defi-academy" },
  { label: "Roadmap", href: "#roadmap" },
  { label: "Rewards", href: "#rewards" },
  { label: "Community", href: "#community" },
  { label: "FAQ", href: "#faq" },
] as const;

export const ABOUT = {
  intro: [
    "Royal Rover is a next-generation blockchain ecosystem designed to deliver secure, transparent, and scalable digital financial solutions. Powered by smart contract technology and community-driven innovation, the platform aims to create a sustainable environment for global participation in decentralized finance.",
    "The ecosystem is built to support secure transactions, transparent reward mechanisms, blockchain scalability, and long-term community growth.",
  ],
  vision:
    "To create a trusted and globally accessible blockchain ecosystem that empowers individuals through innovation, transparency, and decentralized financial opportunities.",
  mission:
    "To build a secure, community-focused blockchain network that enables borderless participation, sustainable growth, and real-world blockchain adoption.",
  values: [
    { title: "Transparency", description: "Every transaction and distribution is verifiable and open for all.", icon: "Box" },
    { title: "Security", description: "Advanced blockchain technology ensures safety and reliability.", icon: "Shield" },
    { title: "Decentralization", description: "Community-first ecosystem without central authority or control.", icon: "Network" },
    { title: "Community Driven", description: "Growth and success powered by an active global community.", icon: "Users" },
    { title: "Future Ready", description: "Built for scalability, innovation and next-gen blockchain solutions.", icon: "Rocket" },
  ],
  blockchain: "Binance Smart Chain (BSC)",
  transaction: "USDT BEP20 (In and Out)",
};

export const CHALLENGES = [
  "Rising global economic uncertainty affecting markets and livelihoods",
  "Increasing job insecurity and mass layoffs across industries",
  "Persistent inflation reducing purchasing power of common people",
  "Economic slowdowns and recession impacting businesses worldwide",
  "Growing unemployment and financial instability in many nations",
  "Rising poverty and widening wealth inequality",
  "Widespread fear, uncertainty, and doubt (FUD) about financial security and the future",
];

export const SOLUTION = {
  title: "Royal Rover — A Decentralized Opportunity for the Future",
  intro: "Through blockchain technology and decentralized participation, we aim to provide:",
  points: [
    { title: "Sustainable opportunities", description: "For global participants across borders.", icon: "Globe" },
    { title: "Decentralized participation", description: "Without centralized control.", icon: "GitBranch" },
    { title: "Low entry barrier", description: "Enabling anyone to start.", icon: "UserPlus" },
    { title: "Transparent operations", description: "Blockchain-based and verifiable.", icon: "ShieldCheck" },
    { title: "Community-driven ecosystem", description: "Built on trust and collaboration.", icon: "Users" },
  ],
  summary:
    "Royal Rover is designed to empower individuals to participate in the digital economy and build prosperity together.",
};

export const DEFI_CONCEPTS = [
  { title: "Decentralization", description: "Financial services without banks or centralized intermediaries.", icon: "Network" },
  { title: "Smart Contracts", description: "Automated, transparent agreements executed on-chain.", icon: "FileCode" },
  { title: "Wallets", description: "Secure self-custody of digital assets and DApp access.", icon: "Wallet" },
  { title: "Blockchain", description: "Immutable ledger technology powering trustless transactions.", icon: "Blocks" },
  { title: "Security", description: "Cryptographic protection and verifiable on-chain records.", icon: "Lock" },
];

export const BSC_ADVANTAGES = [
  { title: "Low Transaction Costs", description: "Minimal gas fees make participation affordable for users worldwide.", icon: "ArrowDownCircle" },
  { title: "High Liquidity & User Base", description: "Huge user base • Easy access to liquidity • Strong market support.", icon: "Users" },
  { title: "Strong Ecosystem Adoption", description: "Widely used and supported by developers, projects, and global communities.", icon: "Globe" },
  { title: "EVM Compatibility", description: "Seamlessly supports Ethereum Virtual Machine (EVM) standards.", icon: "Code" },
];

export const ECOSYSTEM_NODES = [
  { id: "users", label: "Users", description: "Global participants driving ecosystem growth" },
  { id: "wallet", label: "Wallet", description: "Secure Web3 wallet connectivity" },
  { id: "blockchain", label: "Blockchain", description: "Binance Smart Chain infrastructure" },
  { id: "community", label: "Community", description: "Collaborative governance and growth" },
  { id: "rewards", label: "Rewards", description: "Transparent multi-tier reward system" },
  { id: "governance", label: "Governance", description: "Community-led decision making" },
];

export const WALLETS = [
  { name: "MetaMask", color: "#E2761B" },
  { name: "TokenPocket", color: "#2980FE" },
  { name: "SafePal", color: "#6E00FF" },
  { name: "Bitget Wallet", color: "#00F0FF" },
];

export const ONBOARDING_STEPS = [
  { step: 1, title: "Create Wallet", description: "Set up a supported Web3 wallet to store digital assets and interact with DApps." },
  { step: 2, title: "Connect Wallet", description: "Use a supported Web3 wallet to connect securely with the platform." },
  { step: 3, title: "Participate", description: "Register via referral, connect wallet, and confirm participation through your wallet." },
  { step: 4, title: "Community Growth", description: "Grow your network, upgrade ranks, and contribute to ecosystem expansion." },
];

export const PARTICIPATION_STEPS = [
  { title: "Referral Registration", description: "Register using the referral link provided by your introducer or sponsor." },
  { title: "Connect Your Web3 Wallet", description: "Use a supported Web3 wallet to connect securely with the platform." },
  { title: "Confirm Your Participation", description: "Complete the transaction through your wallet and become part of the Royal Rover ecosystem." },
];

export const RANKS = [
  { rank: 1, amount: 42, daily: 0.1555, total: 84, monthly: 4.67 },
  { rank: 2, amount: 60, daily: 0.222, total: 120, monthly: 6.66 },
  { rank: 3, amount: 120, daily: 0.444, total: 240, monthly: 13.33 },
  { rank: 4, amount: 240, daily: 0.888, total: 480, monthly: 26.66 },
  { rank: 5, amount: 500, daily: 1.851, total: 1000, monthly: 55.55 },
  { rank: 6, amount: 1200, daily: 4.4444, total: 2400, monthly: 133.2 },
  { rank: 7, amount: 3000, daily: 11.1111, total: 6000, monthly: 333.33 },
  { rank: 8, amount: 7000, daily: 25.925, total: 14000, monthly: 777.75 },
  { rank: 9, amount: 15000, daily: 55.555, total: 30000, monthly: 1666.67 },
  { rank: 10, amount: 30000, daily: 111.111, total: 60000, monthly: 3333.33 },
  { rank: 11, amount: 70000, daily: 259.259, total: 140000, monthly: 7777.78 },
  { rank: 12, amount: 150000, daily: 555.555, total: 300000, monthly: 16666 },
];

export const DIRECT_REFERRAL_INCOME = [
  { rank: 2, upgrade: 60, income: 13.5 },
  { rank: 3, upgrade: 120, income: 33 },
  { rank: 4, upgrade: 240, income: 66 },
  { rank: 5, upgrade: 500, income: 137.5 },
  { rank: 6, upgrade: 1200, income: 330 },
  { rank: 7, upgrade: 3000, income: 825 },
  { rank: 8, upgrade: 7000, income: 2100 },
  { rank: 9, upgrade: 15000, income: 4500 },
  { rank: 10, upgrade: 30000, income: 9000 },
  { rank: 11, upgrade: 70000, income: 21000 },
  { rank: 12, upgrade: 150000, income: 41250 },
];

export const LEVEL_INCOME = [
  { rank: 1, amount: 42, distributed: 7.2, perLevel: 0.6 },
  { rank: 2, amount: 60, distributed: 7.2, perLevel: 0.6 },
  { rank: 3, amount: 120, distributed: 7.2, perLevel: 0.6 },
  { rank: 4, amount: 240, distributed: 14.4, perLevel: 1.2 },
  { rank: 5, amount: 500, distributed: 30, perLevel: 2.5 },
  { rank: 6, amount: 1200, distributed: 72, perLevel: 6 },
  { rank: 7, amount: 3000, distributed: 180, perLevel: 15 },
  { rank: 8, amount: 7000, distributed: 210, perLevel: 17.5 },
  { rank: 9, amount: 15000, distributed: 450, perLevel: 37.5 },
  { rank: 10, amount: 30000, distributed: 900, perLevel: 75 },
  { rank: 11, amount: 70000, distributed: 2520, perLevel: 210 },
  { rank: 12, amount: 150000, distributed: 9000, perLevel: 750 },
];

export const RANK_UPGRADE_MATRIX = [
  { rank: 1, amount: 42, matrix: 2, each: 10.5, total: 21 },
  { rank: 2, amount: 60, matrix: 4, each: 6, total: 24 },
  { rank: 3, amount: 120, matrix: 8, each: 12, total: 96 },
  { rank: 4, amount: 240, matrix: 16, each: 24, total: 384 },
  { rank: 5, amount: 500, matrix: 32, each: 50, total: 1600 },
  { rank: 6, amount: 1200, matrix: 64, each: 120, total: 7680 },
  { rank: 7, amount: 3000, matrix: 128, each: 300, total: 38400 },
  { rank: 8, amount: 7000, matrix: 256, each: 700, total: 179200 },
  { rank: 9, amount: 15000, matrix: 512, each: 1500, total: 768000 },
  { rank: 10, amount: 30000, matrix: 1024, each: 3000, total: 3072000 },
  { rank: 11, amount: 70000, matrix: 2048, each: 7000, total: 14336000 },
  { rank: 12, amount: 150000, matrix: 4096, each: 15000, total: 61440000 },
];

export const ROYALTY_POOL = [
  { rank: 6, allocation: 22 },
  { rank: 7, allocation: 20 },
  { rank: 8, allocation: 15 },
  { rank: 9, allocation: 15 },
  { rank: 10, allocation: 12 },
  { rank: 11, allocation: 8 },
  { rank: 12, allocation: 8 },
];

export const ROYALTY_QUALIFICATIONS = [
  { rank: 6, condition: "Self Rank 6 + 2 Directs at Rank 5", benefit: "Capped at 2x the value of Rank 6 (Limit: 1,200 USDT)" },
  { rank: 7, condition: "Self Rank 7 + 2 Directs at Rank 6", benefit: "Eligible for 2x Royalty" },
  { rank: 8, condition: "Self Rank 8 + 2 Directs at Rank 7", benefit: "Eligible for 3x Royalty" },
  { rank: 9, condition: "Self Rank 9 + 2 Directs at Rank 8", benefit: "Eligible for 3x Royalty" },
  { rank: 10, condition: "Self Rank 10 + 2 Directs at Rank 9", benefit: "Eligible for 3x Royalty" },
  { rank: 11, condition: "Self Rank 11 + 2 Directs at Rank 10", benefit: "Eligible for 3x Royalty" },
  { rank: 12, condition: "Self Rank 12 + 2 Directs at Rank 11", benefit: "Eligible for Unlimited Royalty" },
];

export const ROADMAP = [
  { phase: 1, period: "Q1 2025", title: "Foundation", description: "R&D, market research, and core smart contract framework." },
  { phase: 2, period: "Q2 2025", title: "Community Expansion", description: "Prototype development and UI testing." },
  { phase: 3, period: "Q3 2025", title: "Beta Launch", description: "Beta launch for early adopters." },
  { phase: 4, period: "Q1 2026", title: "Global Adoption", description: "Full public launch and marketing." },
  { phase: 5, period: "Q2 2026", title: "Innovation Layer", description: "Launch of blockchain explorer and native token airdrop." },
  { phase: 6, period: "Q3 2026+", title: "Future Ecosystem", description: "Native token launch and listing on major exchanges." },
];

export const FAQ_ITEMS = [
  { q: "What is Royal Rover?", a: "Royal Rover is a next-generation blockchain ecosystem built on Binance Smart Chain, delivering secure, transparent, and scalable DeFi solutions through smart contracts and community-driven innovation." },
  { q: "Which blockchain does Royal Rover use?", a: "Royal Rover is built on Binance Smart Chain (BSC) with USDT BEP20 for all transactions in and out." },
  { q: "How do I get started?", a: "Create a supported Web3 wallet (MetaMask, TokenPocket, SafePal, or Bitget Wallet), register via referral link, connect your wallet, and confirm participation." },
  { q: "What is the entry rank amount?", a: "The 1st Rank joining amount is 42 USDT, which yields a total return of 84 USDT (2x) over 540 days through daily bonus distribution." },
  { q: "How is the 42 USDT distributed?", a: "50% (21 USDT) goes to the Working Plan (direct referral, rank upgrade, royalty, level income) and 50% (21 USDT) goes to the Bonus (non-working) plan with daily returns over 540 days." },
  { q: "What is the 2-Matrix structure?", a: "Royal Rover uses a binary 2-Matrix plan where teams grow in multiples of 2 (2, 4, 8, 16...). Every member must refer a minimum of 2 direct referrals to receive income." },
  { q: "What is compression logic?", a: "Income goes to the nearest qualified upline. If not qualified, it compresses upward automatically until a qualified person in the unlimited higher upline is found." },
  { q: "What is Royalty Income?", a: "8% of every rank upgrade (Ranks 1–12) is reserved for the Royalty Pool, distributed among Rank 6–12 members. Rank 12 unlocks unlimited royalty eligibility." },
  { q: "What is the RRT Token Liquidity Pool?", a: "2% of every rank upgrade from Rank 1 to Rank 12 goes to the RRT Token Liquidity Pool to support long-term ecosystem sustainability." },
  { q: "Does 2x include all income?", a: "Note: 2x includes all income. Royalty income cannot be lumped with all the income." },
];

export const WORKING_FLOW = {
  matrix: "2-Matrix Plan (Binary Structure)",
  teamFormat: "Grows in multiples of 2 (2, 4, 8, 16, 32, 64...)",
  requirement: "Every member must refer a minimum of 2 Direct Referrals to receive any type of income.",
  directIncome: "Refer 2 people who join with 42 USDT each → receive Direct Income (10.5 USDT) from every direct referral.",
  spillover: "Extra referrals beyond 2 automatically spill over to the next available empty spot in the binary level below.",
  placement: "Placement happens automatically: top to bottom, left to right.",
};

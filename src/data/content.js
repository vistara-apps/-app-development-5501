export const lessonTopics = [
  {
    id: 1,
    title: "What is Bitcoin?",
    description: "Learn the fundamentals of Bitcoin and how it started the crypto revolution",
    duration: "10 min",
    difficulty: "Beginner",
    isPremium: false,
    category: "Cryptocurrency Basics"
  },
  {
    id: 2,
    title: "Understanding Blockchain",
    description: "Deep dive into blockchain technology and how it works",
    duration: "15 min",
    difficulty: "Beginner",
    isPremium: false,
    category: "Technology"
  },
  {
    id: 3,
    title: "Crypto Wallets Explained",
    description: "Learn about different types of wallets and how to secure your crypto",
    duration: "12 min",
    difficulty: "Beginner",
    isPremium: false,
    category: "Security"
  },
  {
    id: 4,
    title: "DeFi Protocols Overview",
    description: "Introduction to decentralized finance and major protocols",
    duration: "20 min",
    difficulty: "Intermediate",
    isPremium: true,
    category: "DeFi"
  },
  {
    id: 5,
    title: "Yield Farming Strategies",
    description: "Advanced yield farming techniques and risk management",
    duration: "25 min",
    difficulty: "Advanced",
    isPremium: true,
    category: "DeFi"
  },
  {
    id: 6,
    title: "NFT Marketplace Guide",
    description: "How to buy, sell, and create NFTs on popular marketplaces",
    duration: "18 min",
    difficulty: "Intermediate",
    isPremium: true,
    category: "NFTs"
  }
];

export const projectGuides = [
  {
    id: 1,
    title: "Uniswap V3 Liquidity Provision",
    description: "Learn how to provide liquidity on Uniswap V3 and earn fees",
    riskLevel: "Medium",
    expectedReturn: "5-15% APY",
    isPremium: false,
    category: "DeFi"
  },
  {
    id: 2,
    title: "Compound Lending & Borrowing",
    description: "Guide to lending and borrowing on Compound protocol",
    riskLevel: "Low",
    expectedReturn: "3-8% APY",
    isPremium: false,
    category: "DeFi"
  },
  {
    id: 3,
    title: "Yearn Finance Vault Strategies",
    description: "Advanced strategies using Yearn Finance automated vaults",
    riskLevel: "High",
    expectedReturn: "10-25% APY",
    isPremium: true,
    category: "DeFi"
  },
  {
    id: 4,
    title: "Arbitrage Trading Bots",
    description: "Setting up automated arbitrage bots across DEXs",
    riskLevel: "Very High",
    expectedReturn: "15-40% APY",
    isPremium: true,
    category: "Trading"
  },
  {
    id: 5,
    title: "NFT Flipping Strategy",
    description: "Professional NFT flipping techniques and market analysis",
    riskLevel: "High",
    expectedReturn: "Variable",
    isPremium: true,
    category: "NFTs"
  },
  {
    id: 6,
    title: "Staking ETH 2.0",
    description: "Complete guide to staking Ethereum and earning rewards",
    riskLevel: "Low",
    expectedReturn: "4-6% APY",
    isPremium: false,
    category: "Staking"
  }
];

export const tutorialSteps = [
  {
    id: 1,
    title: "Connect Your First Wallet",
    description: "Step-by-step guide to setting up MetaMask",
    estimatedTime: "15 min",
    difficulty: "Beginner",
    isPremium: false,
    steps: [
      "Download MetaMask extension",
      "Create new wallet",
      "Save seed phrase securely",
      "Add networks (Polygon, BSC)",
      "Test with small transaction"
    ]
  },
  {
    id: 2,
    title: "First Token Swap",
    description: "Learn to swap tokens on Uniswap",
    estimatedTime: "10 min",
    difficulty: "Beginner",
    isPremium: false,
    steps: [
      "Connect wallet to Uniswap",
      "Select tokens to swap",
      "Check slippage settings",
      "Review transaction details",
      "Confirm swap"
    ]
  },
  {
    id: 3,
    title: "Liquidity Pool Participation",
    description: "Provide liquidity and earn fees",
    estimatedTime: "20 min",
    difficulty: "Intermediate",
    isPremium: true,
    steps: [
      "Choose liquidity pool",
      "Calculate impermanent loss risk",
      "Approve token spending",
      "Add liquidity",
      "Monitor position"
    ]
  },
  {
    id: 4,
    title: "Yield Farm Setup",
    description: "Start yield farming on popular protocols",
    estimatedTime: "30 min",
    difficulty: "Advanced",
    isPremium: true,
    steps: [
      "Research farm opportunities",
      "Provide base liquidity",
      "Stake LP tokens",
      "Claim and compound rewards",
      "Monitor and exit strategy"
    ]
  }
];

export function getRiskColor(riskLevel) {
  switch (riskLevel.toLowerCase()) {
    case 'low': return '#10b981';
    case 'medium': return '#f59e0b';
    case 'high': return '#ef4444';
    case 'very high': return '#dc2626';
    default: return '#6b7280';
  }
}

export function getDifficultyColor(difficulty) {
  switch (difficulty.toLowerCase()) {
    case 'beginner': return '#10b981';
    case 'intermediate': return '#f59e0b';
    case 'advanced': return '#ef4444';
    default: return '#6b7280';
  }
}
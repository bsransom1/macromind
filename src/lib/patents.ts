export type Patent = {
  id: string;
  keyword: string;
  summary: string;
  group: "infrastructure" | "intelligence" | "economy";
};

export const PATENTS: Patent[] = [
  { id: "P01", keyword: "LegacyEndpoint", summary: "Connects legacy hardware to the high-speed AI backbone", group: "infrastructure" },
  { id: "P02", keyword: "ParallelInversion", summary: "Eliminates wait-states in distributed neural training", group: "infrastructure" },
  { id: "P03", keyword: "BaremetalInversion", summary: "Runs AI directly on silicon, bypassing OS overhead", group: "infrastructure" },
  { id: "P04", keyword: "SmartTVInversion", summary: "Harvests idle compute from consumer Smart TVs", group: "infrastructure" },
  { id: "P05", keyword: "ConsoleInversion", summary: "Converts gaming console GPUs into AI worker nodes", group: "infrastructure" },
  { id: "P06", keyword: "DendriticEdge", summary: "Self-organizing edge network modeled on brain dendrites", group: "infrastructure" },
  { id: "P07", keyword: "RefineryBrain", summary: "Turns raw data streams into refined semantic intelligence", group: "infrastructure" },
  { id: "P08", keyword: "ShardDecomp", summary: "Breaks AI models into atomic shards for fast redistribution", group: "infrastructure" },
  { id: "P09", keyword: "HypervisorSecurity", summary: "Hardens virtualized hardware against multi-tenant attacks", group: "infrastructure" },
  { id: "P10", keyword: "ContextLayer", summary: "Maintains cultural and situational context across sessions", group: "intelligence" },
  { id: "P11", keyword: "LoRAMerging", summary: "Blends expert models in real-time from incoming telemetry", group: "intelligence" },
  { id: "P12", keyword: "GradientPurify", summary: "Filters adversarial gradients during decentralized training", group: "intelligence" },
  { id: "P13", keyword: "BiometricAlign", summary: "Adjusts AI inference to the user\u2019s biometric state", group: "intelligence" },
  { id: "P14", keyword: "SyntheticBattery", summary: "Treats idle compute cycles as a tradeable synthetic asset", group: "intelligence" },
  { id: "P15", keyword: "EnergyArbitrage", summary: "Routes tasks to the cheapest, greenest compute globally", group: "intelligence" },
  { id: "P16", keyword: "SentienceVerify", summary: "Cryptographically distinguishes humans from AI agents", group: "intelligence" },
  { id: "P17", keyword: "SovereignYield", summary: "Calculates economic value generated per sovereign cohort", group: "economy" },
  { id: "P18", keyword: "ComputeNegotiate", summary: "Peer-to-peer marketplace for automated compute bidding", group: "economy" },
  { id: "P19", keyword: "SovereignSemantic", summary: "Protects regional language meaning from global averaging", group: "economy" },
  { id: "P20", keyword: "SwarmIntelligence", summary: "Coordinates millions of devices as a unified supercomputer", group: "economy" },
  { id: "P21", keyword: "BehavioralOracle", summary: "Predicts network needs from historical human behavior", group: "economy" },
  { id: "P22", keyword: "ExascaleGateway", summary: "Bridges local clusters to global exascale infrastructure", group: "economy" },
  { id: "P23", keyword: "QuantumBridge", summary: "Future-proofs the network for quantum compute nodes", group: "economy" },
];

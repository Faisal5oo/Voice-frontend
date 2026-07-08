export const LEADS = [
  {
    id: "LD-1042",
    name: "Sarah Mitchell",
    phone: "+1 (555) 234-8901",
    score: "Hot",
    aiScore: 92,
    intent: "Interested in 3BR near downtown, budget $850K, move-in ready.",
    date: "Today, 9:42 AM",
    requirements: {
      budget: "$850,000",
      location: "Downtown / Westside corridor",
      timeline: "60–90 days",
    },
    callArchitecture: {
      pipelineInstance: "Inbound ISA Broker",
      callDuration: "4m 32s",
      callTimestamp: "July 8, 2026",
      agentId: "VQ-914",
    },
    sentiment: {
      callerSentiment: "Positive / High Intent",
      conversionVelocity: "92% Match Index",
    },
    actionItems: [
      "Route profile to senior investment broker",
      "Compile curated Westside corridor multi-family inventory",
      "Set follow-up automation loop for T+48 hours",
    ],
    frictionPoint: null,
    transcript: [
      {
        id: "s1",
        speaker: "caller",
        text: "Hi, I'm calling about a listing I saw online for the Westside corridor.",
      },
      {
        id: "s2",
        speaker: "agent",
        text: "Of course. I can help you narrow options in that area. What type of property are you considering?",
      },
      {
        id: "s3",
        speaker: "caller",
        text: "We're looking at single-family homes, preferably move-in ready. Our budget is around $850k.",
      },
      {
        id: "s4",
        speaker: "agent",
        text: "That's helpful. I'll route your profile to a senior broker and send comparable listings tonight.",
      },
      {
        id: "s5",
        speaker: "caller",
        text: "Perfect — we'd like to close within the next 60 to 90 days if possible.",
      },
    ],
  },
  {
    id: "LD-1041",
    name: "James Chen",
    phone: "+1 (555) 876-5432",
    score: "Warm",
    aiScore: 68,
    intent: "Looking for investment property, prefers multi-family units.",
    date: "Today, 9:18 AM",
    requirements: {
      budget: "$1.2M – $1.5M",
      location: "Eastside multi-family corridor",
      timeline: "Q3 2026",
    },
    callArchitecture: {
      pipelineInstance: "Luxury Lead Qualifier",
      callDuration: "6m 14s",
      callTimestamp: "July 8, 2026",
      agentId: "VQ-882",
    },
    sentiment: {
      callerSentiment: "Neutral / Evaluating",
      conversionVelocity: "68% Match Index",
    },
    actionItems: [
      "Compile off-market duplex and quad listings",
      "Schedule cap-rate analysis review with investment desk",
      "Queue Q3 pipeline nurture sequence",
    ],
    frictionPoint: null,
    transcript: [
      {
        id: "j1",
        speaker: "caller",
        text: "I'm exploring multi-family investment opportunities on the east side.",
      },
      {
        id: "j2",
        speaker: "agent",
        text: "Great. Are you targeting a specific cap rate or unit count range?",
      },
      {
        id: "j3",
        speaker: "caller",
        text: "Ideally 4–8 units, budget between $1.2M and $1.5M. Timeline is flexible — Q3 this year.",
      },
      {
        id: "j4",
        speaker: "agent",
        text: "I'll compile off-market duplex and quad listings matching that profile.",
      },
    ],
  },
  {
    id: "LD-1040",
    name: "Maria Lopez",
    phone: "+1 (555) 112-3344",
    score: "Cold",
    aiScore: 34,
    intent: "General inquiry, not ready to buy for 6+ months.",
    date: "Yesterday",
    requirements: {
      budget: "Undisclosed",
      location: "Undecided",
      timeline: "6+ months",
    },
    callArchitecture: {
      pipelineInstance: "Lease Follow-Up",
      callDuration: "2m 48s",
      callTimestamp: "July 7, 2026",
      agentId: "VQ-731",
    },
    sentiment: {
      callerSentiment: "Low Intent / Exploratory",
      conversionVelocity: "34% Match Index",
    },
    actionItems: [
      "Enroll in long-cycle nurture drip campaign",
      "Flag for pre-approval documentation follow-up",
      "Suppress high-velocity broker routing until intent lift",
    ],
    frictionPoint:
      "Friction Point: Client explicitly noted an elongated timeline of 6+ months with zero immediate intent markers or pre-approval documentation resolved during verification phase.",
    transcript: [
      {
        id: "m1",
        speaker: "caller",
        text: "I'm just starting to look around — not planning to buy for at least six months.",
      },
      {
        id: "m2",
        speaker: "agent",
        text: "Understood. Do you have a budget range or preferred neighborhoods in mind?",
      },
      {
        id: "m3",
        speaker: "caller",
        text: "Not really. I haven't spoken to a lender yet and I'm still figuring out areas.",
      },
      {
        id: "m4",
        speaker: "agent",
        text: "I'll add you to our nurture sequence and send market updates when you're closer to deciding.",
      },
    ],
  },
];

export function getLeadById(id) {
  return LEADS.find((lead) => lead.id === id) ?? LEADS[0];
}

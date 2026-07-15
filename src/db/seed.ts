import { db } from "./index";
import {
  telemetryEvents,
  transactions,
  alerts,
  threatIntelligence,
  quantumRiskEvents,
  dashboardMetrics,
} from "./schema";
import { v4 as uuidv4 } from "uuid";

function randomFrom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomFloat(min: number, max: number): number {
  return Math.round((Math.random() * (max - min) + min) * 100) / 100;
}

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1) + min);
}

function randomDate(daysBack: number): Date {
  const now = new Date();
  return new Date(now.getTime() - Math.random() * daysBack * 24 * 60 * 60 * 1000);
}

function randomIp(): string {
  return `${randomInt(10, 223)}.${randomInt(0, 255)}.${randomInt(0, 255)}.${randomInt(1, 254)}`;
}

const geoLocations = [
  "New York, US", "London, UK", "Mumbai, IN", "Singapore, SG",
  "Frankfurt, DE", "Tokyo, JP", "São Paulo, BR", "Sydney, AU",
  "Moscow, RU", "Beijing, CN", "Dubai, AE", "Lagos, NG",
  "Pyongyang, KP", "Tehran, IR", "Bucharest, RO",
];

const userIds = Array.from({ length: 50 }, (_, i) => `USR-${String(i + 1).padStart(4, "0")}`);
const accountIds = Array.from({ length: 50 }, (_, i) => `ACC-${String(i + 1).padStart(6, "0")}`);
const deviceIds = Array.from({ length: 30 }, (_, i) => `DEV-${String(i + 1).padStart(4, "0")}`);

const eventTypes = [
  "login_attempt", "failed_login", "port_scan", "firewall_block",
  "dns_query", "ssl_handshake", "data_download", "api_call",
  "privilege_escalation", "lateral_movement", "c2_communication",
  "encryption_downgrade", "certificate_anomaly", "traffic_spike",
  "unusual_protocol", "key_exchange", "vpn_connection",
];

const categories: Array<"malware" | "phishing" | "brute_force" | "data_exfiltration" | "insider_threat" | "quantum_risk" | "credential_stuffing" | "man_in_the_middle" | "ddos" | "supply_chain"> = [
  "malware", "phishing", "brute_force", "data_exfiltration",
  "insider_threat", "quantum_risk", "credential_stuffing",
  "man_in_the_middle", "ddos", "supply_chain",
];

const severities: Array<"critical" | "high" | "medium" | "low" | "info"> = ["critical", "high", "medium", "low", "info"];

const protocols = ["TCP", "UDP", "HTTP", "HTTPS", "SSH", "TLS1.2", "TLS1.3", "QUIC", "DNS"];

const encryptionTypes = ["RSA-2048", "RSA-4096", "AES-128", "AES-256", "ECDH-P256", "ECDH-P384", "RSA-1024", "3DES", "ChaCha20"];

const quantumVulnerableEncryption = ["RSA-2048", "RSA-4096", "RSA-1024", "ECDH-P256", "ECDH-P384"];

const transactionTypes = ["wire_transfer", "ach_payment", "card_payment", "mobile_payment", "atm_withdrawal", "check_deposit", "internal_transfer", "international_wire", "crypto_exchange"];

const merchantCategories = ["retail", "online_shopping", "financial_services", "travel", "gambling", "crypto_exchange", "electronics", "luxury_goods", "money_service", "shell_company"];

const channels = ["web_banking", "mobile_app", "atm", "branch", "api", "swift"];

export async function seed() {
  console.log("🌱 Seeding database...");

  // Clear existing data
  await db.delete(dashboardMetrics);
  await db.delete(quantumRiskEvents);
  await db.delete(threatIntelligence);
  await db.delete(alerts);
  await db.delete(transactions);
  await db.delete(telemetryEvents);

  // Seed Telemetry Events (200)
  const telemetryData = Array.from({ length: 200 }, () => {
    const enc = randomFrom(encryptionTypes);
    const sev = randomFrom(severities);
    const cat = randomFrom(categories);
    return {
      timestamp: randomDate(30),
      sourceIp: randomIp(),
      destinationIp: randomIp(),
      eventType: randomFrom(eventTypes),
      severity: sev,
      category: cat,
      description: generateTelemetryDescription(cat, sev),
      rawPayload: { headers: { "X-Request-ID": uuidv4() }, size: randomInt(64, 65536) },
      geoLocation: randomFrom(geoLocations),
      deviceId: randomFrom(deviceIds),
      userId: randomFrom(userIds),
      protocol: randomFrom(protocols),
      port: randomFrom([22, 80, 443, 3389, 8080, 8443, 53, 25, 445]),
      bytesTransferred: randomInt(100, 1000000),
      encryptionType: enc,
      quantumVulnerable: quantumVulnerableEncryption.includes(enc),
      confidence: randomFloat(0.3, 0.99),
    };
  });
  await db.insert(telemetryEvents).values(telemetryData);
  console.log("  ✅ 200 telemetry events");

  // Seed Transactions (300)
  const txData = Array.from({ length: 300 }, () => {
    const userId = randomFrom(userIds);
    const idx = userIds.indexOf(userId);
    const amount = randomFloat(10, 500000);
    const isFlagged = amount > 100000 || Math.random() > 0.85;
    return {
      timestamp: randomDate(30),
      accountId: accountIds[idx] || randomFrom(accountIds),
      userId,
      transactionType: randomFrom(transactionTypes),
      amount,
      currency: randomFrom(["USD", "EUR", "GBP", "JPY", "INR", "BTC"]),
      merchantCategory: randomFrom(merchantCategories),
      sourceIp: randomIp(),
      deviceFingerprint: `FP-${uuidv4().slice(0, 8)}`,
      geoLocation: randomFrom(geoLocations),
      isInternational: Math.random() > 0.6,
      riskScore: isFlagged ? randomFloat(0.6, 0.99) : randomFloat(0.01, 0.5),
      isFlagged,
      channel: randomFrom(channels),
      recipientAccount: `RCP-${randomInt(100000, 999999)}`,
      description: `Transaction ${randomFrom(transactionTypes)}`,
    };
  });
  await db.insert(transactions).values(txData);
  console.log("  ✅ 300 transactions");

  // Seed Alerts (50)
  const alertsData: Array<typeof alerts.$inferInsert> = [
    {
      title: "Harvest-Now-Decrypt-Later Attack Pattern Detected",
      description: "Large volumes of encrypted data intercepted using RSA-2048 encryption. Pattern consistent with quantum harvest attacks targeting financial records.",
      severity: "critical",
      status: "investigating",
      category: "quantum_risk",
      confidence: 0.92,
      correlatedTelemetryIds: [uuidv4(), uuidv4()],
      correlatedTransactionIds: [uuidv4()],
      aiExplanation: "AI Correlation Engine detected a pattern of systematic data interception targeting encrypted financial communications using RSA-2048. The attack signature matches known harvest-now-decrypt-later (HNDL) tactics where adversaries collect encrypted data today with intent to decrypt using future quantum computers. Key indicators: (1) Unusual traffic patterns to known data collection nodes, (2) Selective targeting of high-value transaction channels, (3) Traffic volume anomalies correlating with large batch transfers. The confidence level of 92% is based on cross-referencing with 3 threat intelligence feeds and behavioral analysis of 47 related network flows.",
      mitreTactic: "Collection",
      mitreAttackId: "T1557",
      affectedAccounts: ["ACC-000012", "ACC-000034"],
      recommendedActions: ["Migrate affected channels to PQC algorithms", "Enable additional monitoring", "Notify affected account holders"],
      falsePositiveProbability: 0.08,
      quantumRiskIndicator: true,
      timestamp: randomDate(3),
    },
    {
      title: "Coordinated Credential Stuffing Campaign",
      description: "Automated login attempts from distributed botnet targeting high-net-worth accounts. Multiple geographic origins detected.",
      severity: "high",
      status: "new",
      category: "credential_stuffing",
      confidence: 0.88,
      correlatedTelemetryIds: [uuidv4(), uuidv4(), uuidv4()],
      correlatedTransactionIds: [],
      aiExplanation: "Behavioral analysis identified coordinated credential stuffing attempts across 23 IP addresses spanning 8 countries. The attack specifically targets accounts with balances exceeding $100K, suggesting reconnaissance-informed targeting. Pattern analysis shows: (1) Login attempts follow a rotating proxy pattern with 15-second intervals, (2) Credential pairs match known dark web dumps from 2024 breaches, (3) User-agent strings show spoofed browser fingerprints. The ML model identified this as a coordinated campaign with 88% confidence by clustering timing patterns and correlating with known botnet infrastructure.",
      mitreTactic: "Credential Access",
      mitreAttackId: "T1110.004",
      affectedAccounts: ["ACC-000001", "ACC-000005", "ACC-000022"],
      recommendedActions: ["Force password reset for affected accounts", "Enable adaptive MFA", "Block identified IP ranges", "Alert SOC team"],
      falsePositiveProbability: 0.12,
      quantumRiskIndicator: false,
      timestamp: randomDate(2),
    },
    {
      title: "Insider Threat - Anomalous Data Access Pattern",
      description: "Employee account showing unusual after-hours access to customer financial records with bulk export behavior.",
      severity: "high",
      status: "investigating",
      category: "insider_threat",
      confidence: 0.85,
      correlatedTelemetryIds: [uuidv4(), uuidv4()],
      correlatedTransactionIds: [uuidv4(), uuidv4()],
      aiExplanation: "User behavior analytics (UEBA) detected significant deviation from baseline activity for employee USR-0017. Key anomalies: (1) Database queries increased 340% from 30-day average, (2) Access occurred between 2:00-4:00 AM local time, outside normal working hours, (3) Bulk export of 12,400 customer records initiated, (4) Correlation with two recent wire transfers to offshore accounts flagged for review. The AI model cross-referenced HR data (no upcoming travel/project justification), access logs, and transaction patterns to determine this represents a high-confidence insider threat scenario.",
      mitreTactic: "Exfiltration",
      mitreAttackId: "T1567",
      affectedAccounts: ["ACC-000017"],
      recommendedActions: ["Suspend employee access immediately", "Initiate forensic investigation", "Review all recent transactions by user", "Preserve audit logs"],
      falsePositiveProbability: 0.15,
      quantumRiskIndicator: false,
      timestamp: randomDate(1),
    },
    {
      title: "Man-in-the-Middle Attack on TLS 1.2 Connection",
      description: "SSL certificate mismatch detected during high-value SWIFT transaction processing. Possible interception of financial messaging.",
      severity: "critical",
      status: "escalated",
      category: "man_in_the_middle",
      confidence: 0.94,
      correlatedTelemetryIds: [uuidv4()],
      correlatedTransactionIds: [uuidv4(), uuidv4(), uuidv4()],
      aiExplanation: "Network traffic analysis detected certificate anomalies during SWIFT message processing. The AI engine identified: (1) Certificate serial number mismatch with expected SWIFT gateway certificates, (2) TLS handshake latency increased by 340ms suggesting traffic interception, (3) Three high-value international wire transfers ($2.4M total) were processed during the anomaly window. Cross-correlation with threat intelligence shows the intercepting IP is associated with APT38 infrastructure. The 94% confidence is derived from certificate validation failure, timing correlation, and threat feed matching.",
      mitreTactic: "Credential Access",
      mitreAttackId: "T1557.002",
      affectedAccounts: ["ACC-000003", "ACC-000028"],
      recommendedActions: ["Halt SWIFT processing", "Rotate certificates", "Engage incident response team", "Notify correspondent banks"],
      falsePositiveProbability: 0.06,
      quantumRiskIndicator: true,
      timestamp: randomDate(1),
    },
    {
      title: "Phishing Campaign Targeting Executive Accounts",
      description: "Spear phishing emails with credential harvesting payloads sent to C-suite executives. Domain spoofing detected.",
      severity: "high",
      status: "new",
      category: "phishing",
      confidence: 0.91,
      correlatedTelemetryIds: [uuidv4(), uuidv4()],
      correlatedTransactionIds: [],
      aiExplanation: "Email security gateway detected sophisticated spear phishing targeting 5 executive accounts. AI analysis shows: (1) Emails use lookalike domains (bankname-secure.com vs bankname.com), (2) Payload analysis reveals credential harvesting kit with real-time proxy capabilities, (3) Content analysis indicates knowledge of internal organizational structure suggesting prior reconnaissance, (4) Two executives clicked the link but MFA prevented credential compromise. The ML classifier identified this as a targeted campaign with 91% confidence based on linguistic analysis and infrastructure correlation.",
      mitreTactic: "Initial Access",
      mitreAttackId: "T1566.001",
      affectedAccounts: [],
      recommendedActions: ["Block identified domains", "Reset executive credentials", "Conduct security awareness briefing", "Implement DMARC enforcement"],
      falsePositiveProbability: 0.09,
      quantumRiskIndicator: false,
      timestamp: randomDate(2),
    },
  ];

  // Generate more alerts
  for (let i = 0; i < 45; i++) {
    const cat = randomFrom(categories);
    const sev = randomFrom(severities);
    const statuses: Array<"new" | "investigating" | "resolved" | "false_positive" | "escalated"> = ["new", "investigating", "resolved", "false_positive", "escalated"];
    alertsData.push({
      title: generateAlertTitle(cat),
      description: `Automated detection of ${cat.replace(/_/g, " ")} activity with ${sev} severity.`,
      severity: sev,
      status: randomFrom(statuses),
      category: cat,
      confidence: randomFloat(0.4, 0.98),
      correlatedTelemetryIds: Array.from({ length: randomInt(1, 4) }, () => uuidv4()),
      correlatedTransactionIds: Array.from({ length: randomInt(0, 3) }, () => uuidv4()),
      aiExplanation: generateAIExplanation(cat, sev),
      mitreTactic: randomFrom(["Initial Access", "Execution", "Persistence", "Privilege Escalation", "Defense Evasion", "Credential Access", "Discovery", "Lateral Movement", "Collection", "Exfiltration"]),
      mitreAttackId: `T${randomInt(1000, 1600)}`,
      affectedAccounts: Array.from({ length: randomInt(0, 3) }, () => randomFrom(accountIds)),
      recommendedActions: ["Review correlated events", "Escalate if confirmed", "Update detection rules"],
      falsePositiveProbability: randomFloat(0.05, 0.45),
      quantumRiskIndicator: cat === "quantum_risk",
      timestamp: randomDate(14),
    });
  }
  await db.insert(alerts).values(alertsData);
  console.log("  ✅ 50 alerts");

  // Seed Threat Intelligence (40)
  const tiData = Array.from({ length: 40 }, () => ({
    indicator: randomFrom([randomIp(), `malicious-${randomInt(1, 999)}.evil.com`, `${uuidv4().slice(0, 16)}`]),
    indicatorType: randomFrom(["ip", "domain", "hash", "email", "url"]),
    threatActor: randomFrom(["APT28", "APT38", "Lazarus Group", "FIN7", "Quantum Harvest Collective", "REvil", "DarkSide", "Cozy Bear", "Sandworm", null]),
    description: randomFrom([
      "Known command and control infrastructure",
      "Malware distribution endpoint",
      "Credential harvesting domain",
      "Quantum computing research proxy",
      "Data exfiltration relay node",
      "Botnet controller",
      "Phishing campaign infrastructure",
      "Supply chain compromise indicator",
    ]),
    severity: randomFrom(severities),
    source: randomFrom(["CISA", "FBI Flash", "FS-ISAC", "Internal Research", "Partner Bank", "NCSC", "ENISA"]),
    confidence: randomFloat(0.5, 0.99),
    tags: randomFrom([["financial", "banking"], ["quantum", "pqc"], ["apt", "nation-state"], ["ransomware", "extortion"], ["insider", "fraud"]]),
    isQuantumRelated: Math.random() > 0.8,
    lastSeen: randomDate(7),
    ttl: randomInt(24, 720),
  }));
  await db.insert(threatIntelligence).values(tiData);
  console.log("  ✅ 40 threat intelligence entries");

  // Seed Quantum Risk Events (25)
  const qrData = Array.from({ length: 25 }, () => {
    const algo = randomFrom(["RSA-2048", "RSA-4096", "RSA-1024", "ECDH-P256", "ECDH-P384", "AES-128", "AES-256", "3DES"]);
    const isVuln = ["RSA-2048", "RSA-4096", "RSA-1024", "ECDH-P256", "ECDH-P384", "3DES"].includes(algo);
    return {
      eventType: randomFrom(["encryption_scan", "key_rotation_needed", "harvest_detection", "algorithm_deprecation", "pqc_migration_required", "certificate_audit"]),
      encryptionAlgorithm: algo,
      keyLength: randomFrom([1024, 2048, 4096, 128, 256, 384]),
      isVulnerable: isVuln,
      riskLevel: isVuln ? randomFrom(["critical", "high", "medium"] as const) : randomFrom(["low", "info"] as const),
      description: `${algo} ${isVuln ? "is vulnerable to quantum computing attacks" : "is considered quantum-safe"}: ${randomFrom(["Key exchange mechanism audit", "Data-at-rest encryption review", "TLS configuration assessment", "Certificate chain analysis"])}`,
      affectedSystem: randomFrom(["Core Banking", "SWIFT Gateway", "Online Banking Portal", "Mobile App Backend", "ATM Network", "Card Processing", "Internal Communications", "Data Warehouse"]),
      dataClassification: randomFrom(["PII", "Financial Records", "Authentication Credentials", "Transaction Logs", "Internal Communications", "Regulatory Reports"]),
      estimatedDecryptionTimeline: isVuln ? randomFrom(["5-7 years", "7-10 years", "10-15 years", "3-5 years"]) : "Not applicable",
      recommendedMigration: isVuln ? randomFrom(["Migrate to CRYSTALS-Kyber", "Implement ML-KEM", "Upgrade to CRYSTALS-Dilithium", "Deploy hybrid PQC/classical", "Transition to SPHINCS+"]) : "No migration needed",
      harvestNowIndicator: isVuln && Math.random() > 0.6,
      timestamp: randomDate(30),
    };
  });
  await db.insert(quantumRiskEvents).values(qrData);
  console.log("  ✅ 25 quantum risk events");

  // Seed Dashboard Metrics
  const metricsData = [];
  const days = 30;
  for (let d = 0; d < days; d++) {
    const date = new Date();
    date.setDate(date.getDate() - d);
    metricsData.push(
      { metricName: "total_events", metricValue: randomInt(400, 800), metricCategory: "telemetry", timestamp: date },
      { metricName: "blocked_threats", metricValue: randomInt(15, 60), metricCategory: "telemetry", timestamp: date },
      { metricName: "total_transactions", metricValue: randomInt(8000, 15000), metricCategory: "transactions", timestamp: date },
      { metricName: "flagged_transactions", metricValue: randomInt(20, 80), metricCategory: "transactions", timestamp: date },
      { metricName: "false_positive_rate", metricValue: randomFloat(0.02, 0.12), metricCategory: "ai_performance", timestamp: date },
      { metricName: "correlation_accuracy", metricValue: randomFloat(0.88, 0.97), metricCategory: "ai_performance", timestamp: date },
      { metricName: "quantum_vulnerable_connections", metricValue: randomInt(50, 200), metricCategory: "quantum", timestamp: date },
      { metricName: "pqc_migrated_systems", metricValue: randomInt(10, 30) + d, metricCategory: "quantum", timestamp: date },
    );
  }
  await db.insert(dashboardMetrics).values(metricsData);
  console.log("  ✅ Dashboard metrics");

  console.log("✅ Seeding complete!");
}

function generateTelemetryDescription(category: string, severity: string): string {
  const descriptions: Record<string, string[]> = {
    malware: ["Malware signature detected in network traffic", "Suspicious executable download intercepted", "Known ransomware C2 communication detected"],
    phishing: ["Phishing email with credential harvesting link detected", "Domain spoofing attempt blocked", "Suspicious redirect chain identified"],
    brute_force: ["Multiple failed authentication attempts from single source", "SSH brute force attack detected", "Password spray attack identified"],
    data_exfiltration: ["Unusual data transfer volume to external endpoint", "Encrypted tunnel to unknown destination", "Large file upload to cloud storage"],
    insider_threat: ["After-hours access to sensitive database", "Bulk data export by privileged user", "Unusual query pattern on customer records"],
    quantum_risk: ["RSA-2048 key exchange on critical channel", "Potential quantum-vulnerable encryption detected", "Harvest-now-decrypt-later pattern identified"],
    credential_stuffing: ["Automated credential testing detected", "Bot-like login pattern from distributed IPs", "Credential reuse from known breach database"],
    man_in_the_middle: ["Certificate mismatch on secure connection", "ARP spoofing detected on internal network", "DNS hijacking attempt identified"],
    ddos: ["Traffic spike exceeding normal baseline by 500%", "SYN flood attack detected", "Application layer DDoS targeting login endpoint"],
    supply_chain: ["Third-party library vulnerability exploited", "Compromised update server detected", "Vendor credential compromise identified"],
  };
  return randomFrom(descriptions[category] || [`${severity} severity ${category} event detected`]);
}

function generateAlertTitle(category: string): string {
  const titles: Record<string, string[]> = {
    malware: ["Malware C2 Communication Detected", "Ransomware Payload Intercepted", "Trojan Activity on Banking Network"],
    phishing: ["Executive Phishing Campaign Detected", "Credential Harvesting Site Identified", "Business Email Compromise Attempt"],
    brute_force: ["Distributed Brute Force Attack", "Password Spray Against AD", "SSH Brute Force from TOR Exit Node"],
    data_exfiltration: ["Sensitive Data Exfiltration Attempt", "Unauthorized Cloud Upload Detected", "Database Dump Transfer Blocked"],
    insider_threat: ["Anomalous Employee Data Access", "Privileged Account Misuse", "After-Hours Bulk Data Export"],
    quantum_risk: ["Quantum-Vulnerable Encryption in Use", "HNDL Attack Pattern Detected", "PQC Migration Required for Critical System"],
    credential_stuffing: ["Credential Stuffing Campaign Active", "Bot Network Targeting Login Portal", "Compromised Credential Usage Spike"],
    man_in_the_middle: ["SSL Interception Detected", "ARP Spoofing on Core Network", "BGP Hijack Affecting Transaction Routing"],
    ddos: ["DDoS Attack on Online Banking", "Application Layer Attack Detected", "Traffic Anomaly on API Gateway"],
    supply_chain: ["Third-Party Compromise Alert", "Vendor Software Backdoor Detected", "Supply Chain Attack Indicator"],
  };
  return randomFrom(titles[category] || [`${category} Alert`]);
}

function generateAIExplanation(category: string, severity: string): string {
  return `The AI correlation engine analyzed multiple data sources and identified a ${severity}-severity ${category.replace(/_/g, " ")} pattern. Cross-referencing ${randomInt(3, 15)} telemetry events with ${randomInt(1, 8)} transactional anomalies, the model determined a confidence score based on: behavioral deviation from baseline (${randomFloat(20, 95)}% deviation), threat intelligence feed correlation (${randomInt(1, 5)} matching indicators), and temporal clustering analysis. The false positive probability has been minimized through ensemble model validation across ${randomInt(2, 4)} independent detection algorithms.`;
}

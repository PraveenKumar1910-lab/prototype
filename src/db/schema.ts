import {
  pgTable,
  uuid,
  text,
  timestamp,
  integer,
  real,
  boolean,
  jsonb,
  pgEnum,
} from "drizzle-orm/pg-core";

// Enums
export const severityEnum = pgEnum("severity", [
  "critical",
  "high",
  "medium",
  "low",
  "info",
]);

export const alertStatusEnum = pgEnum("alert_status", [
  "new",
  "investigating",
  "resolved",
  "false_positive",
  "escalated",
]);

export const threatCategoryEnum = pgEnum("threat_category", [
  "malware",
  "phishing",
  "brute_force",
  "data_exfiltration",
  "insider_threat",
  "quantum_risk",
  "credential_stuffing",
  "man_in_the_middle",
  "ddos",
  "supply_chain",
]);

// Cybersecurity Telemetry Events
export const telemetryEvents = pgTable("telemetry_events", {
  id: uuid("id").defaultRandom().primaryKey(),
  timestamp: timestamp("timestamp").defaultNow().notNull(),
  sourceIp: text("source_ip").notNull(),
  destinationIp: text("destination_ip"),
  eventType: text("event_type").notNull(),
  severity: severityEnum("severity").notNull(),
  category: threatCategoryEnum("category").notNull(),
  description: text("description").notNull(),
  rawPayload: jsonb("raw_payload"),
  geoLocation: text("geo_location"),
  deviceId: text("device_id"),
  userId: text("user_id"),
  protocol: text("protocol"),
  port: integer("port"),
  bytesTransferred: integer("bytes_transferred"),
  encryptionType: text("encryption_type"),
  quantumVulnerable: boolean("quantum_vulnerable").default(false),
  confidence: real("confidence").default(0.5),
});

// Financial Transactions
export const transactions = pgTable("transactions", {
  id: uuid("id").defaultRandom().primaryKey(),
  timestamp: timestamp("timestamp").defaultNow().notNull(),
  accountId: text("account_id").notNull(),
  userId: text("user_id").notNull(),
  transactionType: text("transaction_type").notNull(),
  amount: real("amount").notNull(),
  currency: text("currency").default("USD"),
  merchantCategory: text("merchant_category"),
  sourceIp: text("source_ip"),
  deviceFingerprint: text("device_fingerprint"),
  geoLocation: text("geo_location"),
  isInternational: boolean("is_international").default(false),
  riskScore: real("risk_score").default(0),
  isFlagged: boolean("is_flagged").default(false),
  channel: text("channel"),
  recipientAccount: text("recipient_account"),
  description: text("description"),
});

// Correlated Alerts (AI-driven)
export const alerts = pgTable("alerts", {
  id: uuid("id").defaultRandom().primaryKey(),
  timestamp: timestamp("timestamp").defaultNow().notNull(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  severity: severityEnum("severity").notNull(),
  status: alertStatusEnum("status").default("new").notNull(),
  category: threatCategoryEnum("category").notNull(),
  confidence: real("confidence").notNull(),
  correlatedTelemetryIds: jsonb("correlated_telemetry_ids"),
  correlatedTransactionIds: jsonb("correlated_transaction_ids"),
  aiExplanation: text("ai_explanation").notNull(),
  mitreTactic: text("mitre_tactic"),
  mitreAttackId: text("mitre_attack_id"),
  affectedAccounts: jsonb("affected_accounts"),
  recommendedActions: jsonb("recommended_actions"),
  falsePositiveProbability: real("false_positive_probability").default(0.1),
  quantumRiskIndicator: boolean("quantum_risk_indicator").default(false),
});

// Threat Intelligence Feed
export const threatIntelligence = pgTable("threat_intelligence", {
  id: uuid("id").defaultRandom().primaryKey(),
  timestamp: timestamp("timestamp").defaultNow().notNull(),
  indicator: text("indicator").notNull(),
  indicatorType: text("indicator_type").notNull(),
  threatActor: text("threat_actor"),
  description: text("description").notNull(),
  severity: severityEnum("severity").notNull(),
  source: text("source").notNull(),
  confidence: real("confidence").notNull(),
  tags: jsonb("tags"),
  isQuantumRelated: boolean("is_quantum_related").default(false),
  lastSeen: timestamp("last_seen"),
  ttl: integer("ttl"),
});

// Quantum Risk Monitoring
export const quantumRiskEvents = pgTable("quantum_risk_events", {
  id: uuid("id").defaultRandom().primaryKey(),
  timestamp: timestamp("timestamp").defaultNow().notNull(),
  eventType: text("event_type").notNull(),
  encryptionAlgorithm: text("encryption_algorithm").notNull(),
  keyLength: integer("key_length"),
  isVulnerable: boolean("is_vulnerable").default(false),
  riskLevel: severityEnum("risk_level").notNull(),
  description: text("description").notNull(),
  affectedSystem: text("affected_system"),
  dataClassification: text("data_classification"),
  estimatedDecryptionTimeline: text("estimated_decryption_timeline"),
  recommendedMigration: text("recommended_migration"),
  harvestNowIndicator: boolean("harvest_now_indicator").default(false),
});

// Dashboard Metrics (cached aggregates)
export const dashboardMetrics = pgTable("dashboard_metrics", {
  id: uuid("id").defaultRandom().primaryKey(),
  metricName: text("metric_name").notNull(),
  metricValue: real("metric_value").notNull(),
  metricCategory: text("metric_category").notNull(),
  timestamp: timestamp("timestamp").defaultNow().notNull(),
  metadata: jsonb("metadata"),
});

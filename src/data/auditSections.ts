// src/data/auditSections.ts

export interface AuditQuestion {
  id: string;
  text: string;
  dpdpRef: string;
  weight: number; // 1-3 (3 = critical)
  hint: string;
  gap?: string;
  action?: string;
}

export interface AuditSection {
  id: string;
  title: string;
  icon: string;
  color: string;
  dpdpClause: string;
  description: string;
  questions: AuditQuestion[];
  certificationSteps: string[];
  authority: string;
}

export const AUDIT_SECTIONS: AuditSection[] = [
  {
    id: 'data-flows',
    title: 'Mapping Data Flows',
    icon: '🗺️',
    color: '#0EA5E9',
    dpdpClause: 'Section 4, 8(3), Rule 7 – DPDP Act 2023 & Rules 2025',
    description:
      'Comprehensive inventory and mapping of all personal health data collected, stored, transmitted and processed across the healthcare platform.',
    questions: [
      {
        id: 'df1',
        text: 'Is a complete data inventory (Record of Processing Activities – RoPA) maintained for all patient personal data?',
        dpdpRef: 'Section 8(3), Rule 7',
        weight: 3,
        hint: 'Include name, contact, Aadhaar, clinical notes, diagnostics, billing info.',
        gap: 'Absence of RoPA is a critical non-conformity under Rule 7.',
        action: 'Create and maintain a digital RoPA covering data category, purpose, retention, third parties, and cross-border flows.',
      },
      {
        id: 'df2',
        text: 'Are all data entry points (OPD registration, EMR, telemedicine, billing, lab) mapped and documented?',
        dpdpRef: 'Section 4, 8(3)',
        weight: 3,
        hint: 'Includes mobile apps, web portals, paper-to-digital digitization.',
        gap: 'Undocumented entry points create uncontrolled personal data flow.',
        action: 'Deploy a Data Flow Mapping Tool (DFD Level 1 & 2) and review every 6 months.',
      },
      {
        id: 'df3',
        text: 'Are data flows for cross-border transfers (cloud providers, international labs, telemedicine) identified and controlled?',
        dpdpRef: 'Section 16, Rule 12',
        weight: 3,
        hint: 'Cross-border transfers require Central Government approval under Section 16.',
        gap: 'Unrestricted cross-border transfer without government-approved whitelist is a serious violation.',
        action: 'Audit all SaaS/cloud vendors. Restrict data to MeitY-approved jurisdictions. Use standard contractual clauses.',
      },
      {
        id: 'df4',
        text: 'Is data retention period defined for each data category and enforced technically?',
        dpdpRef: 'Section 8(7), Rule 8',
        weight: 2,
        hint: 'Retention must cease once the purpose is fulfilled. MCI mandates 3-year minimum for clinical records.',
        gap: 'Indefinite data storage violates purpose limitation and erasure obligations.',
        action: 'Define retention schedules in your data governance policy. Implement automated archival/deletion workflows.',
      },
      {
        id: 'df5',
        text: 'Are internal data sharing flows (between departments, doctors, nurses, admin) documented and access-controlled?',
        dpdpRef: 'Section 8(1)',
        weight: 2,
        hint: 'Role-based access control (RBAC) is expected.',
        gap: 'Unrestricted internal sharing violates need-to-know principle.',
        action: 'Implement RBAC in EMR. Document internal data sharing agreements between departments.',
      },
      {
        id: 'df6',
        text: 'Is a data lineage diagram maintained showing data from collection to deletion?',
        dpdpRef: 'Section 8(3)',
        weight: 1,
        hint: 'Supports audit readiness and DPB inspections.',
        gap: 'Inability to demonstrate data lineage during DPB inquiry is a compliance risk.',
        action: 'Use data governance platforms (Collibra, Apache Atlas) or maintain documented lineage maps.',
      },
    ],
    certificationSteps: [
      '1. Conduct Data Discovery using automated scanning tools',
      '2. Classify data by sensitivity (clinical, financial, demographic)',
      '3. Map all processing activities in RoPA template',
      '4. Get RoPA reviewed by Legal/DPO',
      '5. Submit to CERT-In for critical health infrastructure mapping',
    ],
    authority: 'MeitY (Ministry of Electronics & IT) | Data Protection Board of India | CERT-In (for critical infrastructure)',
  },
  {
    id: 'data-purpose',
    title: 'Defining Data Usage Purposes',
    icon: '🎯',
    color: '#8B5CF6',
    dpdpClause: 'Section 5, 6, 7 – Purpose Limitation & Consent',
    description:
      'Ensuring all patient data is collected only for specific, lawful purposes with valid consent and that secondary use is prohibited without re-consent.',
    questions: [
      {
        id: 'dp1',
        text: 'Is consent obtained in a clear, plain-language notice before collecting any patient personal data?',
        dpdpRef: 'Section 5, 6(1)',
        weight: 3,
        hint: 'Notice must specify purpose, data types, rights, and grievance mechanism. Blanket consent is invalid.',
        gap: 'Invalid consent renders all subsequent processing unlawful under Section 6.',
        action: 'Replace all generic consent forms with granular, purpose-specific digital consent with timestamp and version tracking.',
      },
      {
        id: 'dp2',
        text: 'Are separate consents obtained for primary treatment, billing, research, and marketing?',
        dpdpRef: 'Section 6(2)',
        weight: 3,
        hint: 'Each purpose requires a distinct consent. Bundled consent is non-compliant.',
        gap: 'Bundled consent is explicitly invalid under Section 6(2).',
        action: 'Implement a Consent Management System (CMS) with separate consent tokens per purpose.',
      },
      {
        id: 'dp3',
        text: 'Is there a mechanism for patients to withdraw consent at any time with equal ease?',
        dpdpRef: 'Section 6(4)',
        weight: 3,
        hint: 'Withdrawal must be as easy as giving consent. Processing must cease post-withdrawal.',
        gap: 'Absence of withdrawal mechanism is a critical rights violation.',
        action: 'Deploy a patient privacy portal with one-click consent withdrawal. Automate downstream data suppression.',
      },
      {
        id: 'dp4',
        text: 'Is data used for research or AI model training explicitly consented to by patients?',
        dpdpRef: 'Section 7(b)',
        weight: 3,
        hint: 'Secondary use for AI/ML training requires explicit re-consent unless anonymized per DPDP standards.',
        gap: 'Using patient data for AI training without consent is a serious violation (₹250 crore penalty).',
        action: 'Stop using identifiable patient data for model training. Implement differential privacy or obtain explicit AI research consent.',
      },
      {
        id: 'dp5',
        text: 'Is a Legitimate Use Register maintained for processing without consent (e.g., public health, state functions)?',
        dpdpRef: 'Section 7',
        weight: 2,
        hint: 'Section 7 allows certain processing without consent for medical emergency, epidemic control, etc.',
        gap: 'Undocumented legitimate use claims are indefensible during DPB inquiry.',
        action: 'Document all Section 7 legitimate uses with legal basis, data types, and access controls in a formal register.',
      },
      {
        id: 'dp6',
        text: 'Are privacy notices available in local Indian languages for patients?',
        dpdpRef: 'Section 5(1), Schedule I',
        weight: 2,
        hint: 'Notices must be in languages listed in the Eighth Schedule of the Constitution.',
        gap: 'English-only notices may fail the "plain language" requirement for non-English-speaking patients.',
        action: 'Translate all consent notices to Hindi and regional language(s) of your patient base.',
      },
    ],
    certificationSteps: [
      '1. Audit all existing consent forms and replace non-compliant ones',
      '2. Implement ISO 29184-compliant online notice and consent framework',
      '3. Deploy Consent Management Platform (CMP)',
      '4. Register with a DPDP Consent Manager (from Nov 2026 onwards)',
      '5. Conduct annual consent audit with DPO sign-off',
    ],
    authority: 'Data Protection Board of India | MeitY Consent Manager Registry (operational Nov 13, 2026)',
  },
  {
    id: 'security',
    title: 'Strengthening Security Practices',
    icon: '🔐',
    color: '#EF4444',
    dpdpClause: 'Section 8(5), Rule 6 – Security Safeguards',
    description:
      'Technical and organizational measures to protect personal health data against unauthorized access, breaches, and cyber incidents.',
    questions: [
      {
        id: 'sec1',
        text: 'Are all patient data stores encrypted at rest and in transit using AES-256/TLS 1.3 or equivalent?',
        dpdpRef: 'Section 8(5), Rule 6(1)(a)',
        weight: 3,
        hint: 'CERT-In and DPDP Rules require state-of-the-art encryption for health data.',
        gap: 'Unencrypted health data storage is a prima facie violation.',
        action: 'Implement AES-256 at rest. Enforce TLS 1.3 for all data in transit. Disable legacy TLS/SSL.',
      },
      {
        id: 'sec2',
        text: 'Is a breach detection and 72-hour notification process to the Data Protection Board in place?',
        dpdpRef: 'Section 8(6), Rule 7',
        weight: 3,
        hint: 'Breaches must be reported to DPB and affected Data Principals within 72 hours.',
        gap: 'Failure to notify within 72 hours attracts penalties up to ₹200 crore.',
        action: 'Deploy SIEM/SOC tools. Create a documented Incident Response Plan (IRP) with DPO, legal, and IT escalation paths.',
      },
      {
        id: 'sec3',
        text: 'Is multi-factor authentication (MFA) enforced for all clinical and admin platform logins?',
        dpdpRef: 'Rule 6(1)(b)',
        weight: 3,
        hint: 'MFA is a baseline requirement for access to sensitive health data systems.',
        gap: 'Single-factor authentication for EMR access is a high-risk gap.',
        action: 'Enforce TOTP/FIDO2 MFA for all staff. Use hardware keys for privileged access.',
      },
      {
        id: 'sec4',
        text: 'Is role-based access control (RBAC) implemented with least-privilege principles?',
        dpdpRef: 'Section 8(1), Rule 6',
        weight: 3,
        hint: 'Each staff role should access only what is needed for their function.',
        gap: 'Over-privileged access is a major internal breach risk.',
        action: 'Implement RBAC in all clinical systems. Conduct quarterly access privilege reviews. Log all access events.',
      },
      {
        id: 'sec5',
        text: 'Is a vulnerability assessment and penetration testing (VAPT) conducted at least annually?',
        dpdpRef: 'Rule 6(1)(d)',
        weight: 2,
        hint: 'CERT-In mandates VAPT for critical health infrastructure. DPDP Rules expect it for SDFs.',
        gap: 'No VAPT leaves known vulnerabilities exploitable.',
        action: 'Engage a CERT-In empanelled agency for annual VAPT. Remediate critical findings within 30 days.',
      },
      {
        id: 'sec6',
        text: 'Is data pseudonymization or anonymization applied before using data for analytics?',
        dpdpRef: 'Section 8(5)',
        weight: 2,
        hint: 'Anonymized data is outside DPDP scope; pseudonymized data still requires protection.',
        gap: 'Using identifiable data in analytics dashboards or reports is a breach of data minimization.',
        action: 'Deploy k-anonymity or differential privacy for all analytics pipelines. Use synthetic data for testing.',
      },
      {
        id: 'sec7',
        text: 'Is there a regular staff data security awareness training programme in place?',
        dpdpRef: 'Section 8(5)',
        weight: 2,
        hint: 'Human error is the leading cause of breaches. Training is an expected organizational safeguard.',
        gap: 'Untrained staff are a primary breach vector.',
        action: 'Conduct quarterly DPDP/cybersecurity training. Maintain training registers. Include phishing simulation.',
      },
    ],
    certificationSteps: [
      '1. Achieve ISO/IEC 27001:2022 certification (Information Security Management)',
      '2. Achieve ISO/IEC 27799 (Health Informatics Security)',
      '3. Conduct CERT-In empanelled VAPT annually',
      '4. Implement DPDP-aligned ISMS policy',
      '5. Apply for STQC (Standardisation Testing Quality Certification) for health software',
    ],
    authority: 'CERT-In (Computer Emergency Response Team India) | BIS/STQC | ISO/IEC Certification Bodies (BSI, Bureau Veritas, TÜV)',
  },
  {
    id: 'third-party',
    title: 'Reviewing Third-Party Integrations',
    icon: '🔗',
    color: '#F59E0B',
    dpdpClause: 'Section 8(2), 9 – Data Processor Obligations',
    description:
      'Governance of all external vendors, cloud providers, labs, diagnostic partners, and SaaS platforms that process patient data on behalf of the healthcare entity.',
    questions: [
      {
        id: 'tp1',
        text: 'Is a complete inventory of all Data Processors (vendors with patient data access) maintained?',
        dpdpRef: 'Section 8(2)',
        weight: 3,
        hint: 'Includes labs, pharmacies, cloud providers (AWS/Azure), EMR vendors, payment gateways.',
        gap: 'Unknown Data Processors are a hidden liability — fiduciary responsibility remains with you.',
        action: 'Compile and maintain a Vendor Data Processing Register updated quarterly.',
      },
      {
        id: 'tp2',
        text: 'Do all Data Processor contracts include DPDP-compliant data processing clauses?',
        dpdpRef: 'Section 8(2), 9(1)',
        weight: 3,
        hint: 'Must specify: purpose, data types, security standards, sub-processing controls, breach reporting.',
        gap: 'Contracts without DPDP clauses are legally unenforceable as a defence against DPB.',
        action: 'Add a DPDP Data Processing Addendum (DPA) to all vendor contracts. Review legacy contracts immediately.',
      },
      {
        id: 'tp3',
        text: 'Are third-party processors prohibited from sub-processing without explicit written authorization?',
        dpdpRef: 'Section 9(3)',
        weight: 2,
        hint: 'Unauthorised sub-processors can extend your breach liability.',
        gap: 'Uncontrolled sub-processing chains violate fiduciary responsibility.',
        action: 'Insert sub-processor restriction clauses in all DPAs. Maintain a reviewed and approved sub-processor list.',
      },
      {
        id: 'tp4',
        text: 'Is security posture of key vendors assessed before onboarding and annually thereafter?',
        dpdpRef: 'Section 8(5), Rule 6',
        weight: 2,
        hint: 'Vendor risk assessment (VRA) includes SOC2, ISO27001, or equivalent.',
        gap: 'Weak vendor security directly extends your breach surface.',
        action: 'Implement a Vendor Risk Assessment (VRA) framework. Require ISO27001 or SOC2 for high-risk vendors.',
      },
      {
        id: 'tp5',
        text: 'Are APIs connecting to third parties authenticated, rate-limited, and audited?',
        dpdpRef: 'Rule 6(1)',
        weight: 2,
        hint: 'ABDM, insurance API integrations must use OAuth2 + mutual TLS.',
        gap: 'Unauthenticated or unmonitored API endpoints are a breach entry point.',
        action: 'Implement API gateway with OAuth2 authentication, rate limiting, and audit logging for all external integrations.',
      },
      {
        id: 'tp6',
        text: 'Is there a process to immediately terminate data processor access upon contract end?',
        dpdpRef: 'Section 8(7)',
        weight: 2,
        hint: 'Data must be returned or destroyed upon termination per agreed terms.',
        gap: 'Lingering processor access post-termination is a data retention violation.',
        action: 'Create an offboarding checklist for vendors. Require data deletion certificates within 30 days of contract end.',
      },
    ],
    certificationSteps: [
      '1. Create a Vendor Data Processing Register',
      '2. Draft standard DPDP Data Processing Addendum (DPA) template',
      '3. Conduct annual Vendor Risk Assessment (VRA)',
      '4. Verify ABDM/NHA compliance for government integrations',
      '5. Monitor sub-processors via contractual audit rights',
    ],
    authority: 'Data Protection Board of India | NHA (National Health Authority for ABDM integrations) | IRDAI (for insurance APIs)',
  },
  {
    id: 'contracts',
    title: 'Structuring Contracts',
    icon: '📋',
    color: '#10B981',
    dpdpClause: 'Section 8(2), 9 – Contractual Framework',
    description:
      'Legal frameworks governing data sharing between healthcare entities, employers, insurers, research bodies, and platform operators.',
    questions: [
      {
        id: 'ct1',
        text: 'Do all patient-facing service agreements reference DPDP rights (access, correction, erasure, nomination)?',
        dpdpRef: 'Section 11-14',
        weight: 3,
        hint: 'Patients must be informed of their data rights in the service agreement.',
        gap: 'Patient contracts without rights disclosure violate Section 11-14 transparency obligations.',
        action: 'Update all patient registration forms and agreements to include a Patient Data Rights Summary.',
      },
      {
        id: 'ct2',
        text: 'Are staff employment contracts updated to include DPDP confidentiality and data handling obligations?',
        dpdpRef: 'Section 8(5)',
        weight: 2,
        hint: 'Employees handling patient data must sign DPDP-aligned NDAs/data access agreements.',
        gap: 'Staff without contractual data handling obligations expose you to vicarious liability.',
        action: 'Add a DPDP Data Handling Addendum to all employment contracts. Existing staff should re-sign.',
      },
      {
        id: 'ct3',
        text: 'Do research collaboration agreements define data sharing scope, anonymization requirements, and IP rights?',
        dpdpRef: 'Section 7(b), 16',
        weight: 2,
        hint: 'Academic hospital research data sharing must be governed by a formal Data Sharing Agreement (DSA).',
        gap: 'Informal research data sharing without DSA is uncontrolled and legally indefensible.',
        action: 'Create a standard Research Data Sharing Agreement (DSA) template with DPDP compliance clauses.',
      },
      {
        id: 'ct4',
        text: 'Are insurance company data sharing agreements compliant with IRDAI and DPDP requirements?',
        dpdpRef: 'Section 8(2), Rule 9',
        weight: 2,
        hint: 'IRDAI regulations and DPDP must both be satisfied for TPA/insurance integrations.',
        gap: 'Dual regulatory non-compliance (IRDAI + DPDP) doubles penalty risk.',
        action: 'Review all TPA agreements with both DPDP and IRDAI Health Insurance Regulations 2016 lens.',
      },
      {
        id: 'ct5',
        text: 'Does the platform Terms of Service (ToS) clearly distinguish between controller and processor roles?',
        dpdpRef: 'Section 2(i), Section 9',
        weight: 2,
        hint: 'SaaS healthcare platforms must define whether they are Fiduciary or Processor for each client.',
        gap: 'Undefined roles lead to accountability gaps when a breach occurs.',
        action: 'Engage a data protection lawyer to revise ToS and clearly define Data Fiduciary vs Processor relationships.',
      },
      {
        id: 'ct6',
        text: 'Is there a formal Data Sharing Agreement (DSA) for government/ABDM integrations?',
        dpdpRef: 'Section 7, 16',
        weight: 2,
        hint: 'ABDM HIP/HIU roles require formal agreements with NHA and compliance with NDHM framework.',
        gap: 'Operating as ABDM HIP/HIU without formal agreement creates regulatory exposure.',
        action: 'Register with ABDM sandbox, execute NHA HIP Agreement, and align with DPDP obligations.',
      },
    ],
    certificationSteps: [
      '1. Legal audit of all existing contracts for DPDP gaps',
      '2. Draft standard DPA, NDA, and DSA templates',
      '3. Register as ABDM HIP/HIU with NHA if applicable',
      '4. Obtain IRDAI Regulatory Sandbox approval for insurance data flows',
      '5. Annual contract review by Data Protection Officer',
    ],
    authority: 'Data Protection Board of India | NHA/ABDM | IRDAI | Ministry of Health & Family Welfare (for research data)',
  },
  {
    id: 'documentation',
    title: 'Documenting Processes',
    icon: '📁',
    color: '#6366F1',
    dpdpClause: 'Section 8(3), Rule 7, 15 – Accountability & Records',
    description:
      'Creating and maintaining the governance documentation trail that demonstrates ongoing DPDP compliance to the Data Protection Board.',
    questions: [
      {
        id: 'doc1',
        text: 'Is a comprehensive Data Privacy Policy published and accessible to all patients and staff?',
        dpdpRef: 'Section 5(1)',
        weight: 3,
        hint: 'Must cover: data types, purposes, retention, rights, grievance officer contact.',
        gap: 'Absence of a public privacy policy is a visible compliance failure.',
        action: 'Draft and publish a DPDP-compliant Privacy Policy. Review annually and on any material change.',
      },
      {
        id: 'doc2',
        text: 'Is a formal Data Protection Impact Assessment (DPIA) process in place for high-risk activities?',
        dpdpRef: 'Rule 13 (mandatory for SDFs)',
        weight: 3,
        hint: 'High-risk activities: AI diagnostics, genetic data processing, large-scale profiling, children\'s data.',
        gap: 'Processing high-risk health data without DPIA is non-compliant for SDFs.',
        action: 'Adopt ISO 29134-aligned DPIA template. Conduct DPIA before deploying any new high-risk feature.',
      },
      {
        id: 'doc3',
        text: 'Is a Grievance Redressal Officer designated with a publicly accessible contact mechanism?',
        dpdpRef: 'Section 13, Rule 14',
        weight: 3,
        hint: 'All Data Fiduciaries must have a GRO. SDFs need a full DPO. Response within 90 days.',
        gap: 'No GRO designation is a clear statutory violation.',
        action: 'Appoint a Grievance Redressal Officer. Publish name and email on website. Set up ticketing system.',
      },
      {
        id: 'doc4',
        text: 'Are data breach response procedures fully documented with roles, timelines and DPB notification template?',
        dpdpRef: 'Section 8(6), Rule 7',
        weight: 3,
        hint: 'Breach notification to DPB: 72 hours. To Data Principals: as per DPB direction.',
        gap: 'Undocumented breach response leads to chaotic, delayed, and incomplete notifications.',
        action: 'Create a Breach Response Playbook. Conduct an annual tabletop breach simulation exercise.',
      },
      {
        id: 'doc5',
        text: 'Is a staff training register maintained documenting DPDP training attendance?',
        dpdpRef: 'Section 8(5)',
        weight: 2,
        hint: 'Training records are evidence of due diligence during DPB inquiry.',
        gap: 'No training register means no evidence of organizational due diligence.',
        action: 'Implement an LMS-based training tracker. Require annual DPDP certification for all staff with patient data access.',
      },
      {
        id: 'doc6',
        text: 'Are Data Protection Impact Assessments (DPIAs) documented, signed by DPO and archived?',
        dpdpRef: 'Rule 13',
        weight: 2,
        hint: 'DPIAs must be preserved for at least the duration of the processing activity plus 3 years.',
        gap: 'Unsigned or missing DPIAs undermine accountability claims.',
        action: 'Archive all DPIAs in a document management system. Tag with version, date, DPO signature.',
      },
      {
        id: 'doc7',
        text: 'Is a Records of Processing Activities (RoPA) document maintained and updated quarterly?',
        dpdpRef: 'Rule 7',
        weight: 2,
        hint: 'RoPA is the foundational compliance document; must be producible immediately for DPB.',
        gap: 'Outdated or incomplete RoPA fails the accountability test.',
        action: 'Assign RoPA ownership to DPO. Set quarterly review cycles. Automate change tracking.',
      },
    ],
    certificationSteps: [
      '1. Appoint Data Protection Officer (mandatory for Significant Data Fiduciaries)',
      '2. Publish Privacy Policy on website',
      '3. Complete and file RoPA',
      '4. Conduct DPIA for all high-risk processing',
      '5. Get FDPPI (Foundation for Data Protection Professionals in India) organizational assessment',
    ],
    authority: 'Data Protection Board of India (DPB) | FDPPI | MeitY | ISO Certification Bodies for ISO 27701 (Privacy Information Management)',
  },
  {
    id: 'audit-prep',
    title: 'Preparing for Audits',
    icon: '✅',
    color: '#F97316',
    dpdpClause: 'Section 8(4), Rule 13 – Independent Audit',
    description:
      'Readiness for regulatory inspections by the Data Protection Board and mandatory independent annual audits for Significant Data Fiduciaries.',
    questions: [
      {
        id: 'ap1',
        text: 'Has an independent annual compliance audit been conducted by a qualified auditor?',
        dpdpRef: 'Rule 13(1) – mandatory for SDFs',
        weight: 3,
        hint: 'Auditor must be independent. Audit covers technical, legal, and operational controls.',
        gap: 'No independent audit is a direct statutory violation for SDFs.',
        action: 'Engage a CERT-In empanelled cybersecurity firm or a Big-4 privacy practice for annual audit.',
      },
      {
        id: 'ap2',
        text: 'Can all consent records, RoPA, DPIAs and breach logs be produced within 24 hours of a DPB request?',
        dpdpRef: 'Section 28 – DPB Powers',
        weight: 3,
        hint: 'DPB has powers to call for information, conduct inquiries, and issue binding directions.',
        gap: 'Inability to produce records on demand implies non-compliance even if compliant.',
        action: 'Implement a central Compliance Document Repository (SharePoint/GDrive) with 24-hour retrieval SLA.',
      },
      {
        id: 'ap3',
        text: 'Is there a DPB complaint response process with designated legal counsel?',
        dpdpRef: 'Section 27, 28',
        weight: 3,
        hint: 'DPB can issue show-cause notices. You need a pre-identified response team.',
        gap: 'No designated response counsel means chaotic and delayed DPB engagement.',
        action: 'Retain a data protection lawyer. Draft a DPB Response Protocol document with escalation matrix.',
      },
      {
        id: 'ap4',
        text: 'Is a gap assessment against DPDP Act 2023 and Rules 2025 conducted at least bi-annually?',
        dpdpRef: 'Section 8(4)',
        weight: 2,
        hint: 'DPDP is phased — rules evolve. Bi-annual assessment ensures you stay current.',
        gap: 'Static compliance posture will fall behind the evolving DPDP framework.',
        action: 'Schedule bi-annual DPDP gap assessments. Subscribe to MeitY/DPB notifications for regulatory updates.',
      },
      {
        id: 'ap5',
        text: 'Are audit findings tracked in an action register with assigned owners and deadlines?',
        dpdpRef: 'Rule 13',
        weight: 2,
        hint: 'Audit without remediation tracking is meaningless.',
        gap: 'Untracked audit findings repeat in subsequent audits, escalating penalty risk.',
        action: 'Create an Audit Action Register (AAR). Assign findings to owners. Track to closure via monthly reviews.',
      },
      {
        id: 'ap6',
        text: 'Have key staff (DPO, IT head, Legal) completed DPDP certification training?',
        dpdpRef: 'Section 8(3)',
        weight: 2,
        hint: 'FDPPI, DSN, and Pricoris offer recognized DPDP certifications aligned to the Act.',
        gap: 'Uncertified DPO reduces credibility in DPB proceedings.',
        action: 'Enrol DPO in FDPPI CDPP or Pricoris PIMS certification. Train legal team in DPDP Rules 2025.',
      },
      {
        id: 'ap7',
        text: 'Is an annual Board-level DPDP compliance report presented to senior management?',
        dpdpRef: 'Rule 13, Section 8(3)',
        weight: 2,
        hint: 'Board-level accountability demonstrates organizational commitment to DPB.',
        gap: 'No board-level oversight signals that privacy is not a strategic priority.',
        action: 'Prepare quarterly privacy compliance dashboards. Present annual DPDP compliance report to Board/Trustees.',
      },
    ],
    certificationSteps: [
      '1. Achieve ISO 27701:2025 (Privacy Information Management System – PIMS)',
      '2. Engage CERT-In empanelled auditor for annual security audit',
      '3. Obtain FDPPI Organizational Assessment Report',
      '4. Register with Data Protection Board once registration portal opens',
      '5. Target full compliance by May 13, 2027 (statutory deadline)',
    ],
    authority: 'Data Protection Board of India (DPB) | FDPPI | CERT-In | ISO/IEC Certification Bodies | MeitY',
  },
];

export type ComplianceStatus = 'not-started' | 'partial' | 'implemented' | 'verified';

export interface QuestionResponse {
  questionId: string;
  status: ComplianceStatus;
  notes: string;
  score: number;
}

export function calculateSectionScore(
  questions: AuditQuestion[],
  responses: Record<string, QuestionResponse>
): { raw: number; max: number; percent: number; level: string; color: string } {
  const max = questions.reduce((sum, q) => sum + q.weight * 10, 0);
  const raw = questions.reduce((sum, q) => {
    const r = responses[q.id];
    if (!r) return sum;
    return sum + r.score * q.weight;
  }, 0);
  const percent = max > 0 ? Math.round((raw / max) * 100) : 0;
  let level = 'Critical';
  let color = '#EF4444';
  if (percent >= 85) { level = 'Compliant'; color = '#10B981'; }
  else if (percent >= 65) { level = 'Adequate'; color = '#F59E0B'; }
  else if (percent >= 40) { level = 'Developing'; color = '#6366F1'; }
  return { raw, max, percent, level, color };
}

export const STATUS_SCORES: Record<ComplianceStatus, number> = {
  'not-started': 0,
  'partial': 4,
  'implemented': 7,
  'verified': 10,
};

export const STATUS_LABELS: Record<ComplianceStatus, string> = {
  'not-started': 'Not Started',
  'partial': 'Partially Done',
  'implemented': 'Implemented',
  'verified': 'Verified',
};

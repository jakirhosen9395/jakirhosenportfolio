import type {
  Article,
  CertificationItem,
  CommunityItem,
  EducationItem,
  Experience,
  OpenSourceRepo,
  ProcessStage,
  Project,
  SiteSettings,
  SkillCategory,
  SocialLink,
} from '@/types/portfolio'

export const siteSettings: SiteSettings = {
  name: 'Md. Jakir Hosen',
  professionalTitle: 'DevOps Engineer',
  shortTagline:
    'AWS & On-Premises Linux • HashiCorp Vault • Wazuh SIEM • Docker & Kubernetes • GitLab CI/CD • Virtualization & Networking',
  longIntroduction:
    'DevOps Engineer experienced in managing AWS and on-premises Linux infrastructure, CI/CD automation, containerization, and security operations. Skilled in HashiCorp Vault, Wazuh SIEM, Docker, Kubernetes, VMware ESXi, Proxmox VE, iDRAC, and MikroTik, with hands-on experience in DevSecOps, virtualization, and specialized EDA/PDK infrastructure for semiconductor simulation.',
  email: 'jakirhosen.tech@gmail.com',
  phone: '+880 1521-737413',
  location: 'Mohakhali, Dhaka, Bangladesh',
  availabilityStatus: 'DevOps Engineer-I @ GIX System AI',
  profileImage: '/myphoto.png',
  github: 'https://github.com/jakirhosen9395',
  gitlab: '',
  linkedin: 'https://www.linkedin.com/in/hiddenclue0',
  resumeUrl: '/resume.pdf',
  seoTitle: 'Md. Jakir Hosen | DevOps Engineer',
  seoDescription:
    'Portfolio of Md. Jakir Hosen — DevOps Engineer specializing in AWS, on-premises Linux infrastructure, HashiCorp Vault, Wazuh SIEM, Docker, Kubernetes, CI/CD automation, and observability.',
}

export const socialLinks: SocialLink[] = [
  { label: 'GitHub', href: siteSettings.github, type: 'github' },
  { label: 'LinkedIn', href: siteSettings.linkedin, type: 'linkedin' },
  { label: 'Email', href: `mailto:${siteSettings.email}`, type: 'email' },
  { label: 'Resume', href: '/resume', type: 'resume' },
]

export const skillCategories: SkillCategory[] = [
  {
    name: 'Cloud Platforms',
    icon: 'Cloud',
    skills: ['AWS', 'EC2', 'S3', 'RDS', 'VPC', 'ALB', 'Auto Scaling', 'Route 53'],
  },
  {
    name: 'Containers & Orchestration',
    icon: 'Layers3',
    skills: ['Docker', 'Docker Compose', 'Kubernetes', 'Argo CD'],
  },
  {
    name: 'CI/CD & DevSecOps',
    icon: 'GitBranch',
    skills: ['GitLab CI/CD', 'Jenkins', 'SonarQube', 'Trivy'],
  },
  {
    name: 'Secrets Management',
    icon: 'KeyRound',
    skills: ['HashiCorp Vault', 'Raft', 'KV Secrets Engine', 'AppRole', 'Policies'],
  },
  {
    name: 'Security Monitoring (SIEM)',
    icon: 'ShieldAlert',
    skills: ['Wazuh', 'Custom Detection Rules', 'SSH/SFTP Monitoring', 'Firewall Monitoring'],
  },
  {
    name: 'Observability',
    icon: 'Activity',
    skills: ['Elastic APM', 'Kibana', 'Prometheus', 'Grafana', 'Node Exporter'],
  },
  {
    name: 'Linux & Operating Systems',
    icon: 'TerminalSquare',
    skills: ['Ubuntu', 'RHEL', 'Linux Server Administration'],
  },
  {
    name: 'Virtualization & Hardware',
    icon: 'ServerCog',
    skills: ['VMware ESXi', 'Proxmox VE', 'KVM', 'Vagrant', 'VirtualBox', 'Dell iDRAC'],
  },
  {
    name: 'Networking & Security',
    icon: 'Network',
    skills: ['MikroTik RouterOS', 'VLANs', 'Firewall Policies', 'SSH/SFTP Access Control', 'L2TP VPN'],
  },
  {
    name: 'Databases & Messaging',
    icon: 'Database',
    skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Kafka', 'RabbitMQ'],
  },
  {
    name: 'Storage & Registry',
    icon: 'HardDrive',
    skills: ['Amazon S3', 'MinIO', 'RustFS', 'Harbor'],
  },
  {
    name: 'Automation & Version Control',
    icon: 'Code2',
    skills: ['Bash', 'YAML', 'JSON', 'Git', 'GitHub', 'GitLab'],
  },
  {
    name: 'Specialized Infrastructure',
    icon: 'Cpu',
    skills: ['EDA/PDK Environment Management', 'Semiconductor Simulation Tools', 'TigerVNC'],
  },
]

export const experiences: Experience[] = [
  {
    company: 'GIX System AI',
    role: 'DevOps Engineer-I',
    context: 'Cloud & Local Infrastructure Management',
    period: '16 Aug 2026 – Present',
    location: 'Dhaka, Bangladesh',
    current: true,
    description:
      'Leading hybrid cloud and on-premises infrastructure operations, secrets management, SIEM security monitoring, network segmentation, virtualization, and EDA/PDK semiconductor simulation environments.',
    responsibilities: [
      'Provision and manage AWS infrastructure for EDA/PDK tools, configuring VPC peering, Site-to-Site VPN, AWS Client VPN, TigerVNC remote access, and software license management.',
      'Implement and administer HashiCorp Vault for centralized password and secrets management, including employee authentication, access policies, TLS security, automated backups, and disaster recovery.',
      'Configure centralized server monitoring with Wazuh SIEM, including SSH brute-force detection, SFTP access monitoring, and file integrity monitoring for authorized users with automated email alerts.',
      'Implement Prometheus, Grafana, and Node Exporter for Linux server metrics, resource monitoring, dashboards, and alerting.',
      'Design and manage network infrastructure using MikroTik RouterOS, VLAN segmentation, subnetting, firewall policies, L2TP VPN connectivity, and secure resource access.',
      'Administer Ubuntu and RHEL servers, VMware ESXi, Proxmox VE, and Dell iDRAC, managing virtual machines, storage, networking, and isolated environments.',
    ],
    technologies: [
      'AWS',
      'HashiCorp Vault',
      'Wazuh SIEM',
      'Prometheus',
      'Grafana',
      'MikroTik RouterOS',
      'VMware ESXi',
      'Proxmox VE',
      'Dell iDRAC',
      'Ubuntu',
      'RHEL',
      'EDA/PDK',
    ],
  },
  {
    company: 'FirstTrip Ltd. (US-Bangla Group)',
    role: 'DevOps Engineer',
    context: 'Managed Production Services',
    period: '5 Apr 2026 – 13 Aug 2026',
    location: 'Dhaka, Bangladesh',
    description:
      'Operated AWS production workloads, containerized releases, CI/CD DevSecOps quality gates, and APM-driven incident observability across engineering teams.',
    responsibilities: [
      'Administered AWS production infrastructure including EC2, VPC, Application Load Balancer (ALB), and RDS to maintain application availability.',
      'Managed production container deployments using Docker in collaboration with software engineering teams.',
      'Automated build and release workflows in GitLab CI/CD and Jenkins, integrating SonarQube for code quality analysis and Trivy for container and dependency vulnerability scanning.',
      'Implemented application performance monitoring and observability using Elastic APM and Kibana, configuring automated Discord-based alert notifications for production incidents.',
      'Supported production releases, infrastructure changes, and root-cause troubleshooting for deployment and runtime issues.',
    ],
    technologies: [
      'AWS',
      'EC2',
      'VPC',
      'ALB',
      'RDS',
      'Docker',
      'GitLab CI/CD',
      'Jenkins',
      'SonarQube',
      'Trivy',
      'Elastic APM',
      'Kibana',
    ],
  },
  {
    company: 'TechnoNext Software Ltd. (US-Bangla Group)',
    role: 'Junior DevOps Engineer',
    context: 'Managed Dev & Staging Services',
    period: 'Oct 2025 – 2 Apr 2026',
    location: 'Dhaka, Bangladesh',
    description:
      'Maintained development and staging CI/CD pipelines, GitOps synchronization with Argo CD, Kubernetes workloads, and operational runbooks.',
    responsibilities: [
      'Developed and maintained GitLab CI/CD and Jenkins pipelines, automating application build, testing, and deployment workflows across development and staging environments.',
      'Integrated Argo CD and Kubernetes manifests for application deployment and synchronization.',
      'Troubleshot GitLab pipeline failures, resolved merge-related configuration conflicts, and improved pipeline reliability and deployment workflows.',
      'Provisioned and managed Linux-based infrastructure and containerized applications using Docker, Docker Compose, and Kubernetes.',
      'Monitored deployment activities and maintained technical documentation, troubleshooting guides, and operational procedures.',
    ],
    technologies: ['GitLab CI/CD', 'Jenkins', 'Argo CD', 'Kubernetes', 'Docker', 'Docker Compose', 'Linux'],
  },
  {
    company: 'TechnoNext Software Ltd. (US-Bangla Group)',
    role: 'DevOps Intern',
    context: 'Infrastructure & CI/CD Foundation',
    period: '16 Jul 2025 – Oct 2025',
    location: 'Dhaka, Bangladesh',
    description:
      'Built foundational production skills in Linux server administration, Bash scripting, Dockerized deployments, GitLab CI/CD, and core AWS services.',
    responsibilities: [
      'Built hands-on proficiency in Linux server administration, Bash scripting, and Docker-based application deployment.',
      'Assisted in configuring and testing GitLab CI/CD pipelines and maintaining Git-based development workflows.',
      'Supported AWS EC2 and S3 operations under senior engineer supervision and documented technical setup procedures.',
    ],
    technologies: ['Linux', 'Bash', 'Docker', 'GitLab CI/CD', 'Git', 'AWS EC2', 'Amazon S3'],
  },
]

export const projects: Project[] = [
  {
    title: 'HashiCorp Vault Secrets Management & Disaster Recovery',
    slug: 'hashicorp-vault-secrets-dr',
    category: 'Secrets & Identity',
    status: 'Production',
    shortDescription:
      'Centralized HashiCorp Vault with Raft storage, TLS, AppRole authentication, least-privilege policies, and automated encrypted Amazon S3 disaster recovery backups.',
    description:
      'Designed and deployed a centralized HashiCorp Vault architecture to eliminate plaintext credential sharing across teams and workloads, complete with automated encrypted Raft snapshots to Amazon S3 and tested recovery workflows.',
    technologies: ['HashiCorp Vault', 'Raft Storage', 'TLS', 'KV Engine', 'AppRole', 'Bash', 'Amazon S3'],
    coverImage: '',
    gallery: [],
    githubUrl: 'https://github.com/jakirhosen9395/hashicorp_vault',
    problem: [
      'Infrastructure credentials, service tokens, and environment secrets needed centralized lifecycle governance rather than ad-hoc host storage.',
      'Both human engineers and automated workloads required scoped, auditable access with strict least-privilege isolation.',
      'Local secrets storage required verifiable backup encryption and repeatable disaster recovery procedures.',
    ],
    objectives: [
      'Deploy HashiCorp Vault backed by integrated Raft storage and Shamir unsealing over TLS-encrypted endpoints.',
      'Enforce employee authentication and workload AppRole credentials mapped to granular KV v2 access policies.',
      'Automate encrypted Raft snapshot backups to Amazon S3 alongside documented restore and disaster recovery runbooks.',
    ],
    architecture: [
      'Integrated Raft storage backend eliminates external Consul storage dependencies while supporting native atomic snapshots.',
      'KV Secrets Engine v2 provides versioned secret storage with path-level ACL policies separating teams and environments.',
      'TLS termination secures client-to-Vault and cluster communication, paired with Shamir key shares for controlled unsealing.',
    ],
    infrastructure: [
      'Linux server nodes running systemd-managed Vault services with hardened file permissions and mlock support.',
      'Amazon S3 destination bucket configured for off-host encrypted snapshot archival.',
    ],
    deployment: [
      'Repeatable Bash automation scripts handle initialization workflows, policy bootstrapping, and scheduled snapshot shipping.',
      'Role-scoped AppRole IDs and secret IDs authenticate automated CI/CD jobs and services without embedding static root tokens.',
    ],
    cicd: [
      'Policy and configuration changes are version-controlled in Git and applied deterministically via Vault CLI workflows.',
    ],
    security: [
      'Strict path-based HCL policies restrict employees and services to minimum required secrets.',
      'Encrypted Raft snapshots protect secret state in transit and at rest in Amazon S3.',
      'Root token usage is avoided in day-to-day operations in favor of scoped employee and AppRole identities.',
    ],
    observability: [
      'Vault audit logging tracks authentication events, policy evaluations, and secret read/write operations.',
    ],
    troubleshooting: [
      'Documented Shamir unseal procedures after host restarts and Raft snapshot verification steps before recovery drills.',
    ],
    lessonsLearned: [
      'Separating human authentication paths from workload AppRole paths simplifies access audits and credential rotation.',
      'Disaster recovery confidence requires testing encrypted S3 snapshot restoration end-to-end rather than assuming backup scripts succeed.',
    ],
  },
  {
    title: 'Wazuh SIEM & Centralized Security Monitoring',
    slug: 'wazuh-siem-centralized-monitoring',
    category: 'Security Monitoring',
    status: 'Production',
    shortDescription:
      'Centralized Wazuh SIEM telemetry across Ubuntu, RHEL, and MikroTik RouterOS with custom SSH brute-force, SFTP, and FIM detection rules.',
    description:
      'Implemented unified host and network security visibility using Wazuh SIEM, aggregating agent telemetry and router logs with custom XML decoders/rules and automated severity-routed email notifications.',
    technologies: ['Wazuh SIEM', 'Ubuntu', 'RHEL', 'MikroTik RouterOS', 'SMTP Alerting', 'FIM', 'SSH/SFTP'],
    coverImage: '',
    gallery: [],
    githubUrl: 'https://github.com/jakirhosen9395/wazuh-siem-handbook',
    problem: [
      'Security logs across Ubuntu, RHEL servers, and MikroTik network devices were fragmented across hosts without unified correlation.',
      'Default rule thresholds lacked tailored visibility into authorized vs. anomalous SFTP access, SSH brute-force patterns, and sensitive directory changes.',
    ],
    objectives: [
      'Deploy Wazuh agents across Ubuntu and RHEL hosts and ingest syslog telemetry from MikroTik RouterOS.',
      'Author custom detection rules for SSH brute-force detection, SFTP access auditing, and File Integrity Monitoring (FIM).',
      'Configure severity-based SMTP alerting to notify operators promptly without excessive alert fatigue.',
    ],
    architecture: [
      'Central Wazuh manager, indexer, and dashboard collect normalized events from Linux endpoint agents and network syslog streams.',
      'Custom local_rules.xml and decoder extensions classify SSH authentication failures, SFTP session events, and firewall drops.',
      'FIM (syscheck) watches critical system and configuration directories for unauthorized modifications.',
    ],
    infrastructure: [
      'Ubuntu and RHEL managed servers enrolled via authenticated Wazuh agent registration.',
      'MikroTik RouterOS forwarding firewall and VPN access logs to the central collector.',
    ],
    deployment: [
      'Structured handbook documenting manager setup, agent enrollment, syslog forwarding, custom rule testing with wazuh-logtest, and SMTP relay configuration.',
    ],
    cicd: [
      'Rule definitions and configuration templates maintained in Git for reviewable, repeatable rollout across environments.',
    ],
    security: [
      'Encrypted agent-to-manager communication protects telemetry integrity across network segments.',
      'Granular FIM exclusions prevent noisy temp-file churn while catching real config or binary changes.',
    ],
    observability: [
      'Severity-mapped email alerts distinguish informational SFTP audits from high-severity brute-force bursts or integrity violations.',
    ],
    troubleshooting: [
      'Validated custom XML rule matching and frequency thresholds using wazuh-logtest prior to production reloads.',
    ],
    lessonsLearned: [
      'Tuning rule frequency and allowlists for authorized administrative users is critical to keeping SIEM alerts actionable.',
    ],
  },
  {
    title: 'AWS-Based Microservices Infrastructure & CI/CD',
    slug: 'aws-microservices-infrastructure-cicd',
    category: 'Cloud & CI/CD',
    status: 'Case Study',
    shortDescription:
      'Multi-tier AWS VPC, EC2, ALB, Route 53, and Auto Scaling architecture paired with automated GitLab CI/CD and Kubernetes deployments.',
    description:
      'Architected a cloud infrastructure blueprint and automated GitLab CI/CD pipeline for containerized microservices backed by MongoDB and Kafka.',
    technologies: ['AWS', 'EC2', 'VPC', 'ALB', 'Route 53', 'Auto Scaling', 'Docker', 'Kubernetes', 'GitLab CI/CD', 'MongoDB', 'Kafka'],
    coverImage: '',
    gallery: [],
    gitlabUrl: 'https://gitlab.com/devops-microservice-application',
    problem: [
      'Distributed microservices required isolated network boundaries, automated container packaging, and reliable traffic routing across environments.',
    ],
    objectives: [
      'Provision segmented AWS VPC networking with Application Load Balancers, Route 53 DNS, and EC2 Auto Scaling.',
      'Standardize GitLab CI/CD pipelines to build Docker images, run automated checks, and deploy workloads to Kubernetes.',
    ],
    architecture: [
      'Route 53 routes external traffic to an AWS Application Load Balancer fronting private compute subnets.',
      'Microservices communicate asynchronously over Kafka and persist state in MongoDB, packaged as container images.',
    ],
    infrastructure: [
      'AWS VPC with public/private subnet separation, security groups, ALB target groups, and Auto Scaling groups.',
      'Kubernetes deployment manifests coordinating service discovery and rolling updates.',
    ],
    deployment: [
      'Multi-stage Docker builds reduce image footprint before pushing artifacts to the container registry and triggering Kubernetes rollouts.',
    ],
    cicd: [
      'GitLab CI/CD pipeline automates build, containerization, and environment promotion workflows.',
    ],
    security: [
      'Least-privilege AWS security groups restrict ingress to ALB and internal service ports only.',
    ],
    observability: [
      'Centralized container logs and service health checks validate rollout readiness behind the load balancer.',
    ],
    troubleshooting: [
      'Isolated pipeline merge conflicts and container health-probe timeouts during multi-service rollouts.',
    ],
    lessonsLearned: [
      'Consistent health-check endpoints and standardized pipeline templates dramatically reduce cross-service deployment friction.',
    ],
  },
]

export const openSourceRepos: OpenSourceRepo[] = [
  {
    name: 'hashicorp_vault',
    description:
      'HashiCorp Vault deployment with Raft storage, Shamir unsealing, TLS, AppRole/employee auth, and automated encrypted Amazon S3 backups.',
    url: 'https://github.com/jakirhosen9395/hashicorp_vault',
    platform: 'GitHub',
    category: 'Secrets & DR',
    topics: ['HashiCorp Vault', 'Raft', 'AppRole', 'Amazon S3', 'Bash'],
  },
  {
    name: 'wazuh-siem-handbook',
    description:
      'Centralized Wazuh SIEM deployment guide, custom SSH/SFTP/FIM detection rules, MikroTik log integration, and SMTP alert configuration.',
    url: 'https://github.com/jakirhosen9395/wazuh-siem-handbook',
    platform: 'GitHub',
    category: 'Security (SIEM)',
    topics: ['Wazuh SIEM', 'Ubuntu', 'RHEL', 'MikroTik', 'SMTP'],
  },
  {
    name: 'elastic-apm-stack',
    description:
      'Containerized Elasticsearch, Kibana, and Elastic APM deployment with bounded storage configuration and Discord alert integration.',
    url: 'https://github.com/jakirhosen9395/elastic-apm-stack',
    platform: 'GitHub',
    category: 'Observability',
    topics: ['Elastic APM', 'Elasticsearch', 'Kibana', 'Docker', 'Discord Alerts'],
  },
  {
    name: 'gitlab-pipeline',
    description:
      'Centralized GitLab CI/CD pipeline templates coordinating development, staging, and production release workflows.',
    url: 'https://github.com/jakirhosen9395/gitlab-pipeline',
    platform: 'GitHub',
    category: 'CI/CD Automation',
    topics: ['GitLab CI/CD', 'YAML', 'DevSecOps', 'Release Workflows'],
  },
  {
    name: 'linux-tircks',
    description:
      'Practical Linux administration guides covering disk management, KVM, Vagrant, libvirt, SSH hardening, and Git configuration.',
    url: 'https://github.com/jakirhosen9395/linux-tircks',
    platform: 'GitHub',
    category: 'Linux & Virtualization',
    topics: ['Linux', 'KVM', 'Vagrant', 'libvirt', 'SSH'],
  },
  {
    name: 'kubernetes',
    description:
      'Declarative Kubernetes manifests and deployment configurations for containerized microservice workloads.',
    url: 'https://github.com/jakirhosen9395/kubernetes',
    platform: 'GitHub',
    category: 'Orchestration',
    topics: ['Kubernetes', 'YAML', 'Workloads', 'Service Discovery'],
  },
  {
    name: 'devops-microservice-application',
    description:
      'AWS microservices infrastructure blueprint and GitLab CI/CD automation integrating Docker, Kubernetes, MongoDB, and Kafka.',
    url: 'https://gitlab.com/devops-microservice-application',
    platform: 'GitLab',
    category: 'Cloud & Microservices',
    topics: ['AWS', 'Docker', 'Kubernetes', 'MongoDB', 'Kafka'],
  },
  {
    name: 'utilities',
    description:
      'Reusable Docker-based infrastructure setups and documentation for Elastic APM, Kafka, MongoDB, Redis, and supporting services.',
    url: 'https://gitlab.com/learningdevopstools/utilities/utilities',
    platform: 'GitLab',
    category: 'Container Utilities',
    topics: ['Docker Compose', 'Elastic APM', 'Kafka', 'MongoDB', 'Redis'],
  },
]

export const certifications: CertificationItem[] = [
  {
    title: 'DevOps Beginners to Advanced',
    issuer: 'Udemy',
    summary: 'Comprehensive hands-on training covering AWS, Linux, Jenkins, Ansible, Docker, Kubernetes, and Terraform.',
  },
]

export const educationList: EducationItem[] = [
  {
    degree: 'Bachelor of Science in Computer Science & Engineering (Software Engineering)',
    institution: 'International Standard University, Dhaka',
    period: '2021 – 2025',
    score: 'CGPA: 3.55',
  },
  {
    degree: 'Higher Secondary Certificate (HSC) – Science',
    institution: 'Shaheed Ramiz Uddin Cantonment College, Dhaka',
    period: '2019',
    score: 'GPA: 4.58',
  },
  {
    degree: 'Secondary School Certificate (SSC) – Science',
    institution: 'IPH School & College, Dhaka',
    period: '2017',
    score: 'GPA: 5.00',
  },
]

export const communityItems: CommunityItem[] = [
  {
    category: 'Community',
    title: 'Volunteer — Cloud Native Days Bangladesh 2026',
    details: 'Supported community operations and technical sessions for cloud-native practitioners in Bangladesh.',
  },
  {
    category: 'Competitive Programming',
    title: 'Codeforces Rating 1199 • 450+ Problems Solved',
    details: '2nd Place in ISU Programming Contest 2022 and ACM ICPC participant, building algorithmic problem-solving rigor.',
  },
]

export const infraHighlights = [
  {
    title: 'Cloud & EDA Infrastructure',
    summary: 'AWS cloud networking, VPN connectivity, and semiconductor EDA/PDK simulation environments.',
    tags: ['AWS', 'EC2', 'VPC', 'RDS', 'Amazon S3'],
  },
  {
    title: 'Secrets Management & SIEM',
    summary: 'Centralized HashiCorp Vault secrets governance paired with Wazuh SIEM security detection.',
    tags: ['HashiCorp Vault', 'Wazuh', 'SonarQube', 'Trivy'],
  },
  {
    title: 'Containers & CI/CD',
    summary: 'Automated GitLab CI/CD and Jenkins pipelines deploying containerized workloads to Kubernetes.',
    tags: ['Docker', 'Kubernetes', 'GitLab', 'Jenkins', 'Argo CD'],
  },
  {
    title: 'Observability & Monitoring',
    summary: 'Full-stack infrastructure metrics, trace collection, dashboards, and incident alerting.',
    tags: ['Prometheus', 'Grafana', 'Elasticsearch', 'Kibana', 'Elastic APM'],
  },
  {
    title: 'Linux, Virtualization & Networking',
    summary: 'Enterprise Linux servers, hypervisor clusters, hardware management, and MikroTik VLAN security.',
    tags: ['Ubuntu', 'Red Hat', 'VMware', 'Proxmox', 'MikroTik'],
  },
]

export const processStages: ProcessStage[] = [
  { title: 'Discover', description: 'Understand requirements, network boundaries, and operational constraints before provisioning.' },
  { title: 'Design', description: 'Architect resilient infrastructure, VLAN segmentation, secrets flow, and deployment paths.' },
  { title: 'Implement', description: 'Provision cloud and on-premises workloads with reproducible configurations.' },
  { title: 'Automate', description: 'Eliminate manual toil using GitLab CI/CD, Jenkins, Argo CD, and Bash automation.' },
  { title: 'Observe', description: 'Instrument Prometheus, Grafana, Elastic APM, and Kibana with actionable alerting.' },
  { title: 'Secure', description: 'Enforce least-privilege Vault policies, Trivy/SonarQube gates, and Wazuh SIEM rules.' },
  { title: 'Improve', description: 'Run disaster recovery drills, refine alerts, and harden operational runbooks.' },
]

export const articles: Article[] = [
  {
    title: 'HashiCorp Vault in Practice: Raft Storage, AppRole Auth, and Encrypted S3 Disaster Recovery',
    slug: 'hashicorp-vault-raft-approle-s3-disaster-recovery',
    category: 'Secrets & Identity',
    excerpt:
      'A practical engineering blueprint for running TLS-secured HashiCorp Vault with integrated Raft storage, least-privilege employee and AppRole policies, and automated encrypted S3 snapshots.',
    coverImage: '',
    author: 'Md. Jakir Hosen',
    authorRole: 'DevOps Engineer-I',
    publishedDate: '2026-10-18',
    readingTime: 8,
    tags: ['HashiCorp Vault', 'Raft', 'AppRole', 'Amazon S3', 'Security'],
    repoUrl: 'https://github.com/jakirhosen9395/hashicorp_vault',
    relatedProjectSlug: 'hashicorp-vault-secrets-dr',
    content: [],
    blocks: [
      {
        type: 'heading',
        level: 2,
        id: 'why-centralize-secrets-with-raft',
        text: 'Why Centralize Secrets with Integrated Raft Storage',
      },
      {
        type: 'paragraph',
        text: 'When infrastructure spans on-premises Linux hosts, virtualization clusters, and AWS environments, storing passwords or API credentials in host files or CI variables creates operational risk. HashiCorp Vault with integrated Raft storage removes the need for a separate Consul cluster while providing built-in snapshot capability and TLS-encrypted communication.',
      },
      {
        type: 'callout',
        variant: 'note',
        title: 'Architecture Scope',
        text: 'This guide reflects the core design documented in the `hashicorp_vault` repository: Raft storage backend, Shamir unsealing, KV v2 secrets engine, employee and AppRole authentication, and automated encrypted backups to Amazon S3.',
      },
      {
        type: 'heading',
        level: 2,
        id: 'vault-server-configuration',
        text: 'Core Server Configuration with TLS and Raft',
      },
      {
        type: 'paragraph',
        text: 'The foundation of a reliable Vault deployment is enabling `mlock` to prevent sensitive memory from swapping to disk, enforcing TLS on the API listener, and pointing `storage "raft"` to a dedicated persistent volume.',
      },
      {
        type: 'code',
        language: 'hcl',
        filename: '/etc/vault.d/vault.hcl',
        code: `ui            = true
disable_mlock = false

storage "raft" {
  path    = "/opt/vault/data"
  node_id = "vault-node-1"
}

listener "tcp" {
  address         = "0.0.0.0:8200"
  tls_cert_file   = "/etc/vault.d/tls/vault.crt"
  tls_key_file    = "/etc/vault.d/tls/vault.key"
  tls_min_version = "tls12"
}

api_addr     = "https://vault.internal:8200"
cluster_addr = "https://vault.internal:8201"`,
      },
      {
        type: 'heading',
        level: 2,
        id: 'least-privilege-policies-and-approle',
        text: 'Enforcing Least-Privilege Policies and AppRole Access',
      },
      {
        type: 'paragraph',
        text: 'Human operators and automated workloads should never share static credentials or root tokens. Separate human access policies from machine-to-machine `AppRole` identities so every read or update is scoped to explicit KV v2 paths.',
      },
      {
        type: 'code',
        language: 'hcl',
        filename: 'policies/infra-readonly.hcl',
        code: `# Allow read-only access to team-scoped infrastructure secrets
path "kv/data/infra/*" {
  capabilities = ["read", "list"]
}

path "kv/metadata/infra/*" {
  capabilities = ["list"]
}

# Explicitly deny destructive operations on root secret paths
path "kv/delete/*" {
  capabilities = ["deny"]
}`,
      },
      {
        type: 'list',
        items: [
          'Enable the KV v2 engine at `kv/` so secret versions and soft deletes are auditable.',
          'Provision distinct policies per team or environment rather than broad wildcard read permissions.',
          'Bind CI/CD runners and services to `AppRole` roles with short-lived token TTLs and bounded `secret_id` usage.',
        ],
      },
      {
        type: 'heading',
        level: 2,
        id: 'automated-encrypted-s3-backups',
        text: 'Automated Encrypted Backups and Disaster Recovery',
      },
      {
        type: 'paragraph',
        text: 'A Raft snapshot captures the complete encrypted Vault state, policies, and auth bindings in a single atomic file. Shipping snapshots off-host to Amazon S3 with an additional encryption layer ensures recovery remains possible even after full host loss.',
      },
      {
        type: 'code',
        language: 'bash',
        filename: 'scripts/vault-raft-backup.sh',
        code: `#!/usr/bin/env bash
set -euo pipefail

TIMESTAMP=$(date -u +"%Y-%m-%dT%H-%M-%SZ")
BACKUP_DIR="/var/backups/vault"
SNAPSHOT_FILE="\${BACKUP_DIR}/vault-\${TIMESTAMP}.snap"
S3_BUCKET="s3://company-vault-dr-backups/snapshots"

mkdir -p "\${BACKUP_DIR}"
chmod 700 "\${BACKUP_DIR}"

# Capture consistent Raft snapshot using scoped backup token
vault operator raft snapshot save "\${SNAPSHOT_FILE}"

# Encrypt snapshot locally before upload (recipient key managed offline)
gpg --batch --yes --encrypt --recipient "vault-dr@internal" "\${SNAPSHOT_FILE}"

aws s3 cp "\${SNAPSHOT_FILE}.gpg" "\${S3_BUCKET}/vault-\${TIMESTAMP}.snap.gpg" --sse AES256
rm -f "\${SNAPSHOT_FILE}" "\${SNAPSHOT_FILE}.gpg"`,
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Disaster Recovery Verification Checklist',
        text: 'Always test `vault operator raft snapshot restore` against an isolated staging node. Verify Shamir unseal keys, GPG decryption keys, and S3 IAM restore permissions during scheduled DR drills.',
      },
    ],
  },
  {
    title: 'Centralized Security Monitoring with Wazuh SIEM: Custom SSH, SFTP, and FIM Rules',
    slug: 'wazuh-siem-custom-ssh-sftp-fim-rules',
    category: 'Security Monitoring',
    excerpt:
      'How to unify Ubuntu, RHEL, and MikroTik RouterOS telemetry inside Wazuh SIEM, author custom XML detection rules for SSH/SFTP and File Integrity Monitoring, and route severity-based email alerts.',
    coverImage: '',
    author: 'Md. Jakir Hosen',
    authorRole: 'DevOps Engineer-I',
    publishedDate: '2026-10-02',
    readingTime: 7,
    tags: ['Wazuh SIEM', 'RHEL', 'Ubuntu', 'MikroTik', 'FIM'],
    repoUrl: 'https://github.com/jakirhosen9395/wazuh-siem-handbook',
    relatedProjectSlug: 'wazuh-siem-centralized-monitoring',
    content: [],
    blocks: [
      {
        type: 'heading',
        level: 2,
        id: 'unifying-server-and-network-telemetry',
        text: 'Unifying Linux Server and MikroTik Network Telemetry',
      },
      {
        type: 'paragraph',
        text: 'Effective security monitoring requires visibility across both endpoints and the network perimeter. Deploying Wazuh agents on Ubuntu and RHEL hosts gives deep OS-level telemetry, while forwarding MikroTik RouterOS syslogs brings firewall drops, L2TP VPN logins, and administrative changes into the same correlation engine.',
      },
      {
        type: 'heading',
        level: 2,
        id: 'custom-ssh-and-sftp-detection-rules',
        text: 'Authoring Custom SSH Brute-Force and SFTP Audit Rules',
      },
      {
        type: 'paragraph',
        text: 'Out-of-the-box rules catch common SSH authentication failures, but production teams often need tailored rules to audit authorized SFTP transfers separately from suspicious brute-force bursts.',
      },
      {
        type: 'code',
        language: 'xml',
        filename: '/var/ossec/etc/rules/local_rules.xml',
        code: `<group name="local,sshd,sftp,">
  <!-- Audit authorized SFTP subsystem sessions -->
  <rule id="100110" level="5">
    <if_sid>5700</if_sid>
    <match>subsystem request for sftp</match>
    <description>SFTP session started by authenticated user.</description>
    <group>sftp_audit,authentication_success,</group>
  </rule>

  <!-- Escalate repeated failed SSH logins within 60 seconds -->
  <rule id="100115" level="10" frequency="6" timeframe="60">
    <if_matched_sid>5716</if_matched_sid>
    <same_source_ip />
    <description>Possible SSH brute-force attempt detected from single source IP.</description>
    <group>authentication_failures,ssh_bruteforce,</group>
  </rule>
</group>`,
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'Validate Rules Before Restarting the Manager',
        text: 'Always run `/var/ossec/bin/wazuh-logtest` against real sanitized log lines before reloading `wazuh-manager`. A malformed XML rule block can prevent the manager from starting cleanly.',
      },
      {
        type: 'heading',
        level: 2,
        id: 'file-integrity-monitoring-and-alerting',
        text: 'File Integrity Monitoring (FIM) and Severity-Based Email Alerts',
      },
      {
        type: 'paragraph',
        text: 'Wazuh syscheck tracks checksums, ownership, and permissions across sensitive paths such as `/etc/ssh`, `/etc/sudoers.d`, and authorized SFTP directories. Pairing `realtime="yes"` monitoring with severity thresholds in `ossec.conf` ensures critical alerts trigger immediate email notifications.',
      },
      {
        type: 'code',
        language: 'xml',
        filename: '/var/ossec/etc/ossec.conf (excerpt)',
        code: `<syscheck>
  <frequency>43200</frequency>
  <directories check_all="yes" realtime="yes" report_changes="yes">/etc/ssh,/etc/sudoers.d</directories>
  <directories check_all="yes" realtime="yes">/srv/sftp/authorized</directories>
</syscheck>

<global>
  <email_notification>yes</email_notification>
  <smtp_server>smtp.internal.local</smtp_server>
  <email_from>wazuh-alerts@internal.local</email_from>
  <email_to>devops-sec@internal.local</email_to>
</global>

<alerts>
  <email_alert_level>10</email_alert_level>
</alerts>`,
      },
      {
        type: 'list',
        items: [
          'Keep `email_alert_level` high enough (for example level 10+) so operators receive actionable high-severity alerts instead of noisy informational events.',
          'Exclude ephemeral cache or PID directories from FIM to reduce unnecessary manager disk I/O.',
          'Cross-check MikroTik firewall logs alongside SSH alerts to confirm whether perimeter rules are blocking repeat offenders.',
        ],
      },
    ],
  },
  {
    title: 'Bounded-Storage Elastic APM & Kibana Observability with Discord Alerting',
    slug: 'elastic-apm-kibana-bounded-storage-discord-alerting',
    category: 'Observability',
    excerpt:
      'Setting up a containerized Elasticsearch, Kibana, and Elastic APM stack with explicit memory and disk retention guardrails plus automated Discord incident alerts.',
    coverImage: '',
    author: 'Md. Jakir Hosen',
    authorRole: 'DevOps Engineer',
    publishedDate: '2026-07-24',
    readingTime: 6,
    tags: ['Elastic APM', 'Elasticsearch', 'Kibana', 'Docker', 'Observability'],
    repoUrl: 'https://github.com/jakirhosen9395/elastic-apm-stack',
    content: [],
    blocks: [
      {
        type: 'heading',
        level: 2,
        id: 'preventing-runaway-observability-storage',
        text: 'Why Bounded Storage Matters in Self-Hosted Elastic Stacks',
      },
      {
        type: 'paragraph',
        text: 'Application performance monitoring provides huge value during production incident response—until unbounded index growth fills root disks and crashes Elasticsearch. Defining explicit JVM heap limits, container resource bounds, and Index Lifecycle Management (ILM) retention from day one keeps the observability stack predictable.',
      },
      {
        type: 'heading',
        level: 2,
        id: 'containerized-stack-composition',
        text: 'Containerized Elasticsearch, Kibana, and APM Server Layout',
      },
      {
        type: 'paragraph',
        text: 'In the `elastic-apm-stack` configuration, Elasticsearch, Kibana, and Elastic APM run on an isolated Docker bridge network with explicit memory caps and persistent volume mounts.',
      },
      {
        type: 'code',
        language: 'yaml',
        filename: 'docker-compose.yml (excerpt)',
        code: `services:
  elasticsearch:
    image: docker.elastic.co/elasticsearch/elasticsearch:8.14.0
    environment:
      - discovery.type=single-node
      - "ES_JAVA_OPTS=-Xms2g -Xmx2g"
      - xpack.security.enabled=true
    mem_limit: 4g
    volumes:
      - es_data:/usr/share/elasticsearch/data
    networks:
      - observability

  apm-server:
    image: docker.elastic.co/apm/apm-server:8.14.0
    depends_on:
      - elasticsearch
    ports:
      - "8200:8200"
    mem_limit: 512m
    networks:
      - observability`,
      },
      {
        type: 'heading',
        level: 2,
        id: 'discord-incident-alerting',
        text: 'Routing Actionable Incident Alerts to Discord',
      },
      {
        type: 'paragraph',
        text: 'Dashboards alone do not wake up engineers when latency spikes or error rates climb during a production deployment. Integrating Kibana alert rules or webhook relays with Discord channels ensures error bursts, 5xx spikes, and service health drops surface directly where engineering teams collaborate.',
      },
      {
        type: 'list',
        items: [
          'Separate critical production alerts (5xx spikes, APM transaction failures) from noisy debug telemetry.',
          'Configure ILM rollover and delete phases to retain hot APM traces within known disk budgets.',
          'Pin alert payloads with service name, environment, failing transaction route, and direct Kibana Discover link for faster triage.',
        ],
      },
    ],
  },
  {
    title: 'Standardizing GitLab CI/CD Pipelines with SonarQube and Trivy DevSecOps Gates',
    slug: 'standardizing-gitlab-cicd-sonarqube-trivy-gates',
    category: 'CI/CD & DevSecOps',
    excerpt:
      'Structuring reusable GitLab CI/CD templates for dev, staging, and production releases while embedding SonarQube static analysis and Trivy container vulnerability scanning.',
    coverImage: '',
    author: 'Md. Jakir Hosen',
    authorRole: 'DevOps Engineer',
    publishedDate: '2026-05-19',
    readingTime: 7,
    tags: ['GitLab CI/CD', 'SonarQube', 'Trivy', 'Docker', 'Argo CD'],
    repoUrl: 'https://github.com/jakirhosen9395/gitlab-pipeline',
    relatedProjectSlug: 'aws-microservices-infrastructure-cicd',
    content: [],
    blocks: [
      {
        type: 'heading',
        level: 2,
        id: 'eliminating-pipeline-drift',
        text: 'Eliminating Pipeline Drift Across Dev, Staging, and Production',
      },
      {
        type: 'paragraph',
        text: 'When every microservice repository maintains its own copy-pasted `.gitlab-ci.yml`, merge conflicts and inconsistent environment behavior quickly multiply. Centralizing shared pipeline templates allows teams to standardize build, security scanning, and deployment promotion across development, staging, and production branches.',
      },
      {
        type: 'heading',
        level: 2,
        id: 'embedding-sonarqube-and-trivy',
        text: 'Embedding SonarQube and Trivy Before Registry Push',
      },
      {
        type: 'paragraph',
        text: 'Code quality checks and container vulnerability scanning work best when they run automatically inside the pipeline before images reach production environments.',
      },
      {
        type: 'code',
        language: 'yaml',
        filename: '.gitlab/ci/security-gates.yml',
        code: `stages:
  - build
  - quality
  - container-scan
  - deploy

sonarqube-check:
  stage: quality
  image: sonarsource/sonar-scanner-cli:latest
  script:
    - sonar-scanner
      -Dsonar.projectKey="\${CI_PROJECT_NAME}"
      -Dsonar.qualitygate.wait=true
  rules:
    - if: $CI_MERGE_REQUEST_IID || $CI_COMMIT_BRANCH == "main"

trivy-image-scan:
  stage: container-scan
  image: aquasec/trivy:latest
  script:
    - trivy image --exit-code 1 --severity CRITICAL,HIGH --no-progress "\${CI_REGISTRY_IMAGE}:\${CI_COMMIT_SHORT_SHA}"
  needs: ["docker-build"]`,
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Clean GitOps Handoff',
        text: 'Pair CI image builds with Argo CD for Kubernetes deployments so CI pipelines update declarative image tags in Git rather than running imperative `kubectl apply` commands directly against production clusters.',
      },
      {
        type: 'list',
        items: [
          'Use branch-aware rules so feature branches get fast feedback while protected branches enforce full SonarQube quality gates.',
          'Tag container images with immutable commit SHAs rather than mutable `latest` tags for deterministic rollbacks.',
          'Document common pipeline failure patterns (runner cache locks, registry auth, merge conflicts) in shared team runbooks.',
        ],
      },
    ],
  },
]

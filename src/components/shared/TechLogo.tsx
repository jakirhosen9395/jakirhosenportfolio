import { Cpu, HardDrive, Network, Shield, TerminalSquare } from 'lucide-react'
import type { ReactNode } from 'react'

type BrandMark = {
  color: string
  render: () => ReactNode
}

function normalizeTechName(name: string): string {
  return name.trim().toLowerCase()
}

const brandMarks: Record<string, BrandMark> = {
  aws: {
    color: '#FF9900',
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <path d="M5 10.5L7.3 5l2.3 5.5M5.8 9h3" stroke="#0F172A" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M11 5l1.1 5.5L13.5 6l1.4 4.5L16 5" stroke="#0F172A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M17.5 10.2c.6.4 1.8.6 2.3-.1.5-.6 0-1.4-.9-1.7-.9-.3-1.4-.9-1.1-1.7.3-.7 1.3-1 2.2-.5" stroke="#0F172A" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M4 15.5c4.5 3 11.2 3.1 15.8.2" stroke="#FF9900" strokeWidth="2" strokeLinecap="round" />
        <path d="M17.6 14.3l2.6 1.1-1.2 2.4" stroke="#FF9900" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  ec2: {
    color: '#FF9900',
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <rect x="6" y="6" width="12" height="12" rx="2" stroke="#FF9900" strokeWidth="1.9" fill="#FF9900" fillOpacity="0.14" />
        <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" stroke="#FF9900" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    ),
  },
  'amazon s3': {
    color: '#569A31',
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <path d="M5 7l7-3 7 3-1.6 11.2L12 21l-5.4-2.8L5 7z" fill="#569A31" fillOpacity="0.18" stroke="#569A31" strokeWidth="1.8" strokeLinejoin="round" />
        <ellipse cx="12" cy="7" rx="6.5" ry="2.2" stroke="#569A31" strokeWidth="1.6" />
      </svg>
    ),
  },
  s3: {
    color: '#569A31',
    render: () => brandMarks['amazon s3'].render(),
  },
  rds: {
    color: '#2563EB',
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <ellipse cx="12" cy="6" rx="7" ry="2.8" fill="#2563EB" fillOpacity="0.18" stroke="#2563EB" strokeWidth="1.7" />
        <path d="M5 6v12c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8V6" stroke="#2563EB" strokeWidth="1.7" />
        <path d="M5 12c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8" stroke="#2563EB" strokeWidth="1.5" />
      </svg>
    ),
  },
  vpc: {
    color: '#2563EB',
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <path d="M7.5 18h9.5a4 4 0 00.8-7.9A5.5 5.5 0 007 8.5 4.2 4.2 0 007.5 18z" fill="#2563EB" fillOpacity="0.14" stroke="#2563EB" strokeWidth="1.8" />
        <circle cx="9.5" cy="13.5" r="1.2" fill="#06B6D4" />
        <circle cx="14.5" cy="13.5" r="1.2" fill="#06B6D4" />
        <path d="M10.7 13.5h2.6" stroke="#06B6D4" strokeWidth="1.5" />
      </svg>
    ),
  },
  alb: {
    color: '#8C4FFF',
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <circle cx="5" cy="12" r="2.2" fill="#8C4FFF" />
        <circle cx="19" cy="6" r="2" stroke="#8C4FFF" strokeWidth="1.7" />
        <circle cx="19" cy="12" r="2" stroke="#8C4FFF" strokeWidth="1.7" />
        <circle cx="19" cy="18" r="2" stroke="#8C4FFF" strokeWidth="1.7" />
        <path d="M7.2 12H17M7 11l10-4.5M7 13l10 4.5" stroke="#8C4FFF" strokeWidth="1.5" />
      </svg>
    ),
  },
  'route 53': {
    color: '#8C4FFF',
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="8" stroke="#8C4FFF" strokeWidth="1.8" fill="#8C4FFF" fillOpacity="0.12" />
        <path d="M4.5 12h15M12 4a12 12 0 010 16M12 4a12 12 0 000 16" stroke="#8C4FFF" strokeWidth="1.4" />
      </svg>
    ),
  },
  'auto scaling': {
    color: '#FF9900',
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <path d="M4 16l4-4 3 3 5-6 4 4" stroke="#FF9900" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M16 5h4v4" stroke="#FF9900" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  docker: {
    color: '#2496ED',
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <path d="M5 10h2.5v2.3H5V10zm3.2 0h2.5v2.3H8.2V10zm3.2 0h2.5v2.3h-2.5V10zm-3.2-3h2.5v2.3H8.2V7zm3.2 0h2.5v2.3h-2.5V7zm3.2 3h2.5v2.3h-2.5V10z" fill="#2496ED" />
        <path d="M2.5 13.5h15.8c1.5 0 2.7-.8 3.2-2-.8-.5-1.9-.5-2.6-.1-.2-1-.9-1.8-1.7-2.2-.5.8-.7 1.7-.3 2.5-.5.3-1.2.4-1.8.4H2.5c0 4.2 3.2 7.2 7.8 7.2 4.9 0 8.8-2.4 10.2-6.3" stroke="#2496ED" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  'docker compose': {
    color: '#2496ED',
    render: () => brandMarks.docker.render(),
  },
  kubernetes: {
    color: '#326CE5',
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <polygon points="12,2.5 19.5,6.2 21.2,14.2 16,20.5 8,20.5 2.8,14.2 4.5,6.2" fill="#326CE5" fillOpacity="0.15" stroke="#326CE5" strokeWidth="1.7" />
        <circle cx="12" cy="12" r="3" stroke="#326CE5" strokeWidth="1.6" />
        <path d="M12 5v4M12 15v4M5.8 8.5l3.5 2M14.7 13.5l3.5 2M18.2 8.5l-3.5 2M9.3 13.5l-3.5 2" stroke="#326CE5" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  vmware: {
    color: '#607078',
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <rect x="3.5" y="4.5" width="11" height="11" rx="2.2" stroke="#0091DA" strokeWidth="2" />
        <rect x="9.5" y="8.5" width="11" height="11" rx="2.2" stroke="#F38B00" strokeWidth="2" />
      </svg>
    ),
  },
  'vmware esxi': {
    color: '#0091DA',
    render: () => brandMarks.vmware.render(),
  },
  proxmox: {
    color: '#E57000',
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <path d="M4.5 6.5l4.2 4.2-4.2 4.2M19.5 6.5l-4.2 4.2 4.2 4.2" stroke="#E57000" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M7.8 4.2L12 8.4l4.2-4.2M7.8 19.8L12 15.6l4.2 4.2" stroke="#334155" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  'proxmox ve': {
    color: '#E57000',
    render: () => brandMarks.proxmox.render(),
  },
  linux: {
    color: '#0F172A',
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <path d="M12 3.5c-2.3 0-3.8 1.8-3.8 4.4 0 1.4-.9 2.9-1.8 4.6-.9 1.7-.7 4 1.1 5.4 1.3 1 3.1 1.4 4.5 1.4s3.2-.4 4.5-1.4c1.8-1.4 2-3.7 1.1-5.4-.9-1.7-1.8-3.2-1.8-4.6 0-2.6-1.5-4.4-3.8-4.4z" fill="#0F172A" fillOpacity="0.12" stroke="#0F172A" strokeWidth="1.7" />
        <circle cx="10.5" cy="7.5" r="0.8" fill="#0F172A" />
        <circle cx="13.5" cy="7.5" r="0.8" fill="#0F172A" />
        <path d="M10.4 9.6l1.6 1 1.6-1" stroke="#F59E0B" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  'linux server administration': {
    color: '#0F172A',
    render: () => brandMarks.linux.render(),
  },
  ubuntu: {
    color: '#E95420',
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="5.5" stroke="#E95420" strokeWidth="2.1" />
        <circle cx="12" cy="4" r="1.7" fill="#E95420" stroke="#FFFFFF" strokeWidth="0.8" />
        <circle cx="5.2" cy="16" r="1.7" fill="#E95420" stroke="#FFFFFF" strokeWidth="0.8" />
        <circle cx="18.8" cy="16" r="1.7" fill="#E95420" stroke="#FFFFFF" strokeWidth="0.8" />
      </svg>
    ),
  },
  'red hat': {
    color: '#EE0000',
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <path d="M6.5 13c.8-4 2.7-6 5.5-6s4.7 2 5.5 6" fill="#EE0000" fillOpacity="0.2" stroke="#EE0000" strokeWidth="1.8" />
        <ellipse cx="12" cy="14.5" rx="8.5" ry="2.6" stroke="#EE0000" strokeWidth="1.8" />
      </svg>
    ),
  },
  rhel: {
    color: '#EE0000',
    render: () => brandMarks['red hat'].render(),
  },
  mikrotik: {
    color: '#293239',
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <rect x="3" y="9" width="18" height="9" rx="2" fill="#293239" fillOpacity="0.12" stroke="#293239" strokeWidth="1.7" />
        <path d="M7 9V5M12 9V4M17 9V5" stroke="#2563EB" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="7" cy="13.5" r="1" fill="#06B6D4" />
        <circle cx="11" cy="13.5" r="1" fill="#06B6D4" />
      </svg>
    ),
  },
  'mikrotik routeros': {
    color: '#293239',
    render: () => brandMarks.mikrotik.render(),
  },
  gitlab: {
    color: '#FC6D26',
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <path d="M12 20.5L3.5 14l2.1-9.5L8.4 10h7.2l2.8-5.5 2.1 9.5L12 20.5z" fill="#FC6D26" fillOpacity="0.2" stroke="#FC6D26" strokeWidth="1.7" strokeLinejoin="round" />
      </svg>
    ),
  },
  'gitlab ci/cd': {
    color: '#FC6D26',
    render: () => brandMarks.gitlab.render(),
  },
  jenkins: {
    color: '#D24939',
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" fill="#D24939" fillOpacity="0.14" stroke="#D24939" strokeWidth="1.7" />
        <circle cx="10.2" cy="10" r="1" fill="#0F172A" />
        <circle cx="13.8" cy="10" r="1" fill="#0F172A" />
        <path d="M9.5 14.5c1.5 1.2 3.5 1.2 5 0" stroke="#0F172A" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M9 17.5l3-1.4 3 1.4-3 1.4-3-1.4z" fill="#D24939" />
      </svg>
    ),
  },
  'argo cd': {
    color: '#EF7B4D',
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="8" fill="#EF7B4D" fillOpacity="0.16" stroke="#EF7B4D" strokeWidth="1.8" />
        <path d="M8.5 13.5c1-2.5 2.5-4 3.5-4s2.5 1.5 3.5 4" stroke="#EF7B4D" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="10" cy="11" r="1" fill="#0F172A" />
        <circle cx="14" cy="11" r="1" fill="#0F172A" />
      </svg>
    ),
  },
  git: {
    color: '#F05032',
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <rect x="5" y="5" width="14" height="14" rx="2.5" transform="rotate(45 12 12)" fill="#F05032" fillOpacity="0.16" stroke="#F05032" strokeWidth="1.7" />
        <circle cx="12" cy="9" r="1.4" fill="#F05032" />
        <circle cx="12" cy="15" r="1.4" fill="#F05032" />
        <circle cx="15" cy="12" r="1.4" fill="#F05032" />
        <path d="M12 9v6M12 10.5l3 1.5" stroke="#F05032" strokeWidth="1.5" />
      </svg>
    ),
  },
  github: {
    color: '#0F172A',
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <path d="M12 3a9 9 0 00-2.85 17.54c.45.08.62-.2.62-.43v-1.5c-2.52.55-3.05-1.07-3.05-1.07-.41-1.05-1-1.33-1-1.33-.82-.56.06-.55.06-.55.9.06 1.38.93 1.38.93.8 1.38 2.11.98 2.62.75.08-.58.31-.98.57-1.2-2.01-.23-4.12-1-4.12-4.48 0-.99.35-1.8.93-2.43-.09-.23-.4-1.15.09-2.4 0 0 .76-.24 2.48.93a8.6 8.6 0 014.52 0c1.72-1.17 2.48-.93 2.48-.93.49 1.25.18 2.17.09 2.4.58.63.93 1.44.93 2.43 0 3.49-2.12 4.25-4.14 4.47.32.28.61.83.61 1.67v2.48c0 .24.16.52.62.43A9 9 0 0012 3z" fill="#0F172A" />
      </svg>
    ),
  },
  bash: {
    color: '#4EAA25',
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <rect x="3" y="4.5" width="18" height="15" rx="2.5" fill="#4EAA25" fillOpacity="0.14" stroke="#4EAA25" strokeWidth="1.8" />
        <path d="M7.5 9.5l3 2.5-3 2.5M12.5 14.5h4" stroke="#4EAA25" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  sonarqube: {
    color: '#4E9BCD',
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <path d="M4.5 18.5A12 12 0 0118.5 5" stroke="#4E9BCD" strokeWidth="2" strokeLinecap="round" />
        <path d="M8.5 18.5A8 8 0 0118.5 9" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" />
        <path d="M12.5 18.5a4 4 0 016-5.5" stroke="#06B6D4" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  trivy: {
    color: '#1904DA',
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <path d="M12 3L4.5 6.5v5.5c0 4.6 3.2 8.2 7.5 9.2 4.3-1 7.5-4.6 7.5-9.2V6.5L12 3z" fill="#1904DA" fillOpacity="0.14" stroke="#1904DA" strokeWidth="1.8" />
        <path d="M9 9.5h6M12 9.5v6.5" stroke="#1904DA" strokeWidth="1.9" strokeLinecap="round" />
      </svg>
    ),
  },
  'hashicorp vault': {
    color: '#0F172A',
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <polygon points="3.5,4.5 20.5,4.5 12,20" fill="#F59E0B" fillOpacity="0.18" stroke="#0F172A" strokeWidth="1.8" strokeLinejoin="round" />
        <circle cx="12" cy="9.2" r="1.1" fill="#0F172A" />
        <path d="M12 10.3v3.2" stroke="#0F172A" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  'raft storage': {
    color: '#2563EB',
    render: () => brandMarks['hashicorp vault'].render(),
  },
  approle: {
    color: '#2563EB',
    render: () => brandMarks['hashicorp vault'].render(),
  },
  wazuh: {
    color: '#00A9E0',
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <path d="M12 3L4.5 6.2v5.6c0 4.6 3.2 8.2 7.5 9.2 4.3-1 7.5-4.6 7.5-9.2V6.2L12 3z" fill="#00A9E0" fillOpacity="0.16" stroke="#00A9E0" strokeWidth="1.8" />
        <path d="M7.5 9.5l2 5.5 2.5-4 2.5 4 2-5.5" stroke="#00A9E0" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  'wazuh siem': {
    color: '#00A9E0',
    render: () => brandMarks.wazuh.render(),
  },
  prometheus: {
    color: '#E6522C',
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" fill="#E6522C" fillOpacity="0.14" stroke="#E6522C" strokeWidth="1.8" />
        <path d="M12 6.5c1.5 1.8 2.2 3.2 2.2 4.8a2.2 2.2 0 01-4.4 0c0-1.6.7-3 2.2-4.8z" fill="#E6522C" />
        <path d="M8.5 16h7M9.5 18.2h5" stroke="#E6522C" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  grafana: {
    color: '#F46800',
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <path d="M12 4.5a7.5 7.5 0 107.2 9.6 5.5 5.5 0 11-5.7-7" stroke="#F46800" strokeWidth="2" strokeLinecap="round" />
        <circle cx="12" cy="12" r="2.3" fill="#F46800" />
      </svg>
    ),
  },
  elasticsearch: {
    color: '#005571',
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <path d="M6.5 7.5h11a5.5 5.5 0 00-11 0z" fill="#FED10A" />
        <path d="M5 12h12.5" stroke="#00BFB3" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M6.5 16.5h11a5.5 5.5 0 01-11 0z" fill="#0077CC" />
      </svg>
    ),
  },
  kibana: {
    color: '#E8478B',
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <path d="M6 4.5h12L6 16V4.5z" fill="#E8478B" fillOpacity="0.85" />
        <path d="M6 19.5h12l-6-7-6 7z" fill="#00BFB3" />
      </svg>
    ),
  },
  'elastic apm': {
    color: '#00BFB3',
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" fill="#00BFB3" fillOpacity="0.14" stroke="#00BFB3" strokeWidth="1.8" />
        <path d="M6.5 12.5h3l1.6-4 2.3 7 1.6-3h2.5" stroke="#00BFB3" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  postgresql: {
    color: '#4169E1',
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <path d="M12 4.5c-4 0-6.5 2.5-6.5 6 0 2.5 1.3 4.6 3 5.5v3.5l3.5-1.5 3.5 1.5V16c1.7-.9 3-3 3-5.5 0-3.5-2.5-6-6.5-6z" fill="#4169E1" fillOpacity="0.16" stroke="#4169E1" strokeWidth="1.7" />
        <circle cx="10" cy="10" r="0.9" fill="#4169E1" />
        <circle cx="14" cy="10" r="0.9" fill="#4169E1" />
      </svg>
    ),
  },
  mysql: {
    color: '#4479A1',
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <path d="M4.5 16c2.5-5 6.5-8.5 11.5-8.5 2 0 3.5 1 4 2.5-2.5.5-4.5 1.8-6 3.8 1.8.2 3.2 1 4.2 2.2-2.8 0-5.2-.5-7.2-1.8-2 .8-4.2 1.4-6.5 1.8z" fill="#4479A1" fillOpacity="0.2" stroke="#4479A1" strokeWidth="1.7" strokeLinejoin="round" />
      </svg>
    ),
  },
  mongodb: {
    color: '#47A248',
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <path d="M12 3.5c2.8 3.2 4.2 6.3 4.2 9.2 0 3.2-1.7 5.6-4.2 7.3-2.5-1.7-4.2-4.1-4.2-7.3 0-2.9 1.4-6 4.2-9.2z" fill="#47A248" fillOpacity="0.22" stroke="#47A248" strokeWidth="1.7" />
        <path d="M12 9v12" stroke="#47A248" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  redis: {
    color: '#DC382D',
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <path d="M12 4.5l7.5 3.3L12 11.2 4.5 7.8 12 4.5z" fill="#DC382D" fillOpacity="0.25" stroke="#DC382D" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M4.5 12l7.5 3.3 7.5-3.3M4.5 16l7.5 3.3 7.5-3.3" stroke="#DC382D" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  kafka: {
    color: '#231F20',
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <circle cx="9" cy="12" r="2.2" stroke="#231F20" strokeWidth="1.8" />
        <circle cx="16.5" cy="6.5" r="1.8" stroke="#231F20" strokeWidth="1.7" />
        <circle cx="16.5" cy="17.5" r="1.8" stroke="#231F20" strokeWidth="1.7" />
        <circle cx="9" cy="5" r="1.6" stroke="#231F20" strokeWidth="1.6" />
        <circle cx="9" cy="19" r="1.6" stroke="#231F20" strokeWidth="1.6" />
        <path d="M9 6.6v3.2M9 14.2v3.2M10.8 10.6l4.2-3M10.8 13.4l4.2 3" stroke="#231F20" strokeWidth="1.5" />
      </svg>
    ),
  },
  rabbitmq: {
    color: '#FF6600',
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <rect x="4.5" y="10" width="14.5" height="9.5" rx="1.8" fill="#FF6600" fillOpacity="0.18" stroke="#FF6600" strokeWidth="1.7" />
        <path d="M6.5 10V4.5h2.2V10M11 10V4.5h2.2V10" stroke="#FF6600" strokeWidth="1.7" strokeLinejoin="round" />
        <rect x="13" y="13.5" width="3" height="3" rx="0.6" fill="#FF6600" />
      </svg>
    ),
  },
  minio: {
    color: '#C72E49',
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <path d="M5 18V7.5L12 14l7-6.5V18" stroke="#C72E49" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  rustfs: {
    color: '#EA580C',
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="7.5" stroke="#EA580C" strokeWidth="2" strokeDasharray="3 1.5" />
        <path d="M9.5 9h3.8a1.7 1.7 0 010 3.4H9.5V9zm0 3.4L14 16" stroke="#0F172A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  harbor: {
    color: '#60B932',
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <path d="M10.5 4.5h3l1 12.5h-5l1-12.5z" fill="#60B932" fillOpacity="0.2" stroke="#60B932" strokeWidth="1.7" />
        <path d="M6 19.5h12" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" />
        <path d="M13.5 7l5-2M13.5 7l5 2" stroke="#06B6D4" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
}

function getFallbackIcon(label: string) {
  const normalized = normalizeTechName(label)
  if (normalized.includes('eda') || normalized.includes('pdk') || normalized.includes('simulation')) {
    return <Cpu className="h-4 w-4 text-primary" aria-hidden="true" />
  }
  if (normalized.includes('security') || normalized.includes('firewall') || normalized.includes('fim') || normalized.includes('tls')) {
    return <Shield className="h-4 w-4 text-cyan" aria-hidden="true" />
  }
  if (normalized.includes('vpc') || normalized.includes('vpn') || normalized.includes('vlan')) {
    return <Network className="h-4 w-4 text-electric" aria-hidden="true" />
  }
  if (normalized.includes('storage') || normalized.includes('idrac')) {
    return <HardDrive className="h-4 w-4 text-primary" aria-hidden="true" />
  }
  return <TerminalSquare className="h-4 w-4 text-primary" aria-hidden="true" />
}

export function TechLogo({ name }: { name: string }) {
  const key = normalizeTechName(name)
  const mark = brandMarks[key]
  return (
    <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center" aria-hidden="true">
      {mark ? mark.render() : getFallbackIcon(name)}
    </span>
  )
}

export function TechBadge({
  name,
  compact = false,
}: {
  name: string
  compact?: boolean
}) {
  return (
    <span
      title={name}
      aria-label={name}
      className={`inline-flex items-center gap-2 rounded-lg border border-border bg-white font-medium text-text-main shadow-2xs transition hover:-translate-y-0.5 hover:border-electric/50 hover:bg-surface ${
        compact ? 'px-2.5 py-1 text-xs' : 'px-3 py-1.5 text-xs'
      }`}
    >
      <TechLogo name={name} />
      <span>{name}</span>
    </span>
  )
}

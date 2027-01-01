import { useState, useEffect, useCallback, useRef, useSyncExternalStore, type ReactNode } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import { motion, AnimatePresence } from 'framer-motion';
import MicrosoftButton from '@site/src/components/MicrosoftButton';
import MouseTrackingWrapper from '@site/src/components/MouseTrackingWrapper';
import CatbeeIcon from '@site/src/components/Icon';
import styles from './catbee-container-studio.module.scss';
import { ContainerStudioConfig, type PlatformKey } from './config';

const mediaPath = '/media/catbee-container-studio';

const subscribeOS = () => () => {};
const getClientOSSnapshot = (): PlatformKey => ContainerStudioConfig.detectOS();
const getServerOSSnapshot = (): PlatformKey => 'windows';

export type CategoryKey = 'all' | 'containers' | 'images' | 'volumes' | 'networks' | 'observability' | 'settings';

export interface StudioScreen {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: 'containers' | 'images' | 'volumes' | 'networks' | 'observability' | 'settings';
  categoryLabel: string;
  description: string;
  image: string;
  highlights: string[];
  badge?: string;
  icon: string;
}

export const studioScreens: StudioScreen[] = [
  {
    id: 'containers-list',
    number: '01',
    title: 'Container Dashboard & Fleet Control',
    subtitle: 'Live state, fleet usage headers, Compose stacks, and bulk actions',
    category: 'containers',
    categoryLabel: 'Containers',
    image: `${mediaPath}/1.containers-list.png`,
    icon: 'view_in_ar',
    badge: 'Fleet Control',
    description:
      'Monitor your active container ecosystem in a unified operational cockpit. Track fleet CPU and memory summaries, running and stopped badges, published port shortcuts, pinned priority containers, and collapsible Docker Compose groups with aggregate metrics and one-click start, stop, restart, or force recreate actions.',
    highlights: [
      'Pin standalone or Compose containers to a top Pinned section (1-50 configurable limit)',
      'Docker Compose grouping with collapsible stacks and aggregate CPU / Memory metrics',
      'Live fleet header usage summaries with real-time Docker event updates',
      'Force recreate for individual containers, selected rows, or Compose groups',
      'Interactive published port pills with quick-launch browser links',
      'Quick filters for running, k8s-managed, and pinned containers'
    ]
  },
  {
    id: 'containers-logs',
    number: '02',
    title: 'Real-Time Streaming & Pop-Out Logs',
    subtitle: 'Pop-out log windows, structured JSON logs, quick switcher sidebar, and ANSI search',
    category: 'containers',
    categoryLabel: 'Containers',
    image: `${mediaPath}/2.containers-logs.png`,
    icon: 'terminal',
    badge: 'Live Logs',
    description:
      'Stream live stdout and stderr with virtualized scrolling in full ANSI color alongside the Container Quick Switcher sidebar (pre-filled from list search with pinned containers on top). Toggle Structured logs for JSON lines, pop out logs into side-by-side windows with search and direct restart, or edit ports and restart policies from the header.',
    highlights: [
      'Pop out container logs into dedicated windows with Ctrl/Cmd + F search and Restart',
      'Options menu for timestamps, Wrap lines, Local dates, Structured logs, and Tail lines',
      'Instant regex (.*), case-sensitive (Aa), whole-word (W), and match-only filtering',
      'Collapsible Container Quick Switcher with pinned priority and list search sync',
      'Unified header with live restart policy dropdown and port mapping editor'
    ]
  },
  {
    id: 'containers-env',
    number: '03',
    title: 'Environment Variables Editor & Inspector',
    subtitle: 'Inspect, edit, paste .env files, and safely recreate containers with updated variables',
    category: 'containers',
    categoryLabel: 'Containers',
    image: `${mediaPath}/3.containers-env.png`,
    icon: 'tune',
    badge: 'Env & Recreation',
    description:
      'Inspect, search, copy, add, edit, or remove environment variables injected into the container runtime. Paste full .env files directly into any field and save changes with safe container recreation and rollback protection.',
    highlights: [
      'Interactive key-value variable editor with direct raw .env file paste support',
      'Safe Docker Engine container recreation preserving volumes and ports',
      'Automatic rollback protection if recreation or startup encounters an error',
      'Clean key-value table formatting with instant search and one-click copy',
      'Unsaved changes guard protecting drafts when navigating away or switching tabs'
    ]
  },
  {
    id: 'containers-mounts',
    number: '04',
    title: 'Mounts, Volumes & Storage Bindings',
    subtitle: 'Mount summary counters, in-place mount editing, and one-click file navigation',
    category: 'containers',
    categoryLabel: 'Containers',
    image: `${mediaPath}/4.containers-mounts.png`,
    icon: 'folder_shared',
    badge: 'Storage Maps',
    description:
      'Gain clear visibility into host directory bind mounts, named volumes, and declared volume paths with summary counters (attached, read/write, read-only, declared). Edit mounts in place, jump straight to volume details, open host bind folders, or click any destination path to browse it in the Files tab.',
    highlights: [
      'Source-to-destination cards linking directly to Volume Details and host folders',
      'Summary counters for attached mounts, read/write, read-only, and declared paths',
      'Click any Container path or Declared volume path to open it in Files',
      'In-place Edit Mounts editor with host directory picker and safe recreation',
      'Engine recreation safety preserving image IDs and anonymous volume sources'
    ]
  },
  {
    id: 'containers-files',
    number: '05',
    title: 'In-Container Files Explorer & Monaco Editor',
    subtitle: 'Browse directories, inspect permissions, and edit files live with Monaco Editor',
    category: 'containers',
    categoryLabel: 'Containers',
    image: `${mediaPath}/5.containers-files.png`,
    icon: 'folder_open',
    badge: 'Files & Monaco',
    description:
      'Explore the running container filesystem with clickable breadcrumbs, column sorting, resizable split panes, and folder filtering. View and edit configuration files up to 10 MB in-app using Monaco Editor with Cancel/Save controls, inspect permissions and sizes, and safely delete files.',
    highlights: [
      'Integrated Monaco Editor for syntax-highlighted in-container viewing and Cancel/Save editing',
      'Breadcrumb path navigation, session-remembered folders, and Ctrl/Cmd + F filtering',
      'File permission modes (rwxr-xr-x), exact sizes, timestamps, and safe deletion',
      '10 MB preview limit, binary file protection, and resizable split pane (25%-75%)',
      'Symlink recognition without following to prevent circular traversal loops'
    ]
  },
  {
    id: 'containers-shell',
    number: '06',
    title: 'Embedded Interactive Terminal',
    subtitle: 'Direct bash, sh, ash, or zsh PTY sessions with Find in terminal',
    category: 'containers',
    categoryLabel: 'Containers',
    image: `${mediaPath}/6.containers-shell.png`,
    icon: 'wysiwyg',
    badge: 'Embedded Shell',
    description:
      'Drop straight into an interactive terminal session inside any running container. Built with xterm.js featuring full PTY emulation, Find in terminal search, live Connected status badge, Reconnect control, and automatic fallback across bash, sh, ash, and zsh.',
    highlights: [
      '1-click interactive PTY shell powered by xterm.js',
      'Built-in Find in terminal bar (Enter / Shift+Enter / Esc navigation)',
      'Live Connected status indicator and one-click Reconnect button',
      'Automatic shell detection across bash, sh, ash, and zsh',
      'Full ANSI colors, keyboard navigation, copy/paste, and responsive resizing'
    ]
  },
  {
    id: 'containers-stats',
    number: '07',
    title: 'Real-Time Performance Pulse',
    subtitle: 'Live streaming telemetry for CPU %, Memory, Network I/O & Block I/O',
    category: 'containers',
    categoryLabel: 'Containers',
    image: `${mediaPath}/7.containers-stats.png`,
    icon: 'speed',
    badge: 'Telemetry Pulse',
    description:
      'Monitor live container resource consumption with interactive streaming charts and point-in-time hover tooltips. Track CPU percentage, active memory against configured limits, network throughput (Rx/Tx), and disk block I/O (Read/Write) with automatic background throttling.',
    highlights: [
      'Live streaming CPU % chart with interactive hover inspection tooltips',
      'Memory usage curve with threshold boundaries and percentage tracking',
      'Real-time Network I/O throughput (Rx and Tx)',
      'Disk Block I/O tracking read and write bandwidth',
      'Throttled updates when minimized or hidden to save host CPU'
    ]
  },
  {
    id: 'images-list',
    number: '08',
    title: 'Image Inventory & Registry Hub',
    subtitle: 'Browse pulled and built images with fleet sizes, filters, and quick launch',
    category: 'images',
    categoryLabel: 'Images',
    image: `${mediaPath}/8.images-list.png`,
    icon: 'layers',
    badge: 'Image Fleet',
    description:
      'Catalog all local Docker images with repository names, tags, copyable IDs, virtual disk footprints, and relative ages. Pull images from Docker Hub or private registries, filter by usage, launch containers in one click, customize visible columns, or prune dangling images.',
    highlights: [
      'Total image count and fleet disk footprint counters',
      'Segmented status filtering: All, Used, Unused, and Dangling',
      'Pull images directly from Docker Hub or private container registries',
      '1-click Run container dialog on every image row',
      'Bulk selection, customizable columns, and safe dangling cleanup'
    ]
  },
  {
    id: 'images-details',
    number: '09',
    title: 'Deep Layer & Metadata Inspector',
    subtitle: 'Inspect layer breakdown, history commands, OS/Arch, and dependent containers',
    category: 'images',
    categoryLabel: 'Images',
    image: `${mediaPath}/9.images-details.png`,
    icon: 'data_object',
    badge: 'Layer Breakdown',
    description:
      'Inspect the anatomy of any Docker image with unified metadata cards for creation date, author, OS/Arch, entrypoint, and CMD. Step through layer-by-layer build commands and sizes, launch containers via Run, and audit every container using the image.',
    highlights: [
      'Unified summary header with size badge, copyable ID, and quick Run action',
      'Detailed layer-by-layer size breakdown and Dockerfile command history',
      'Metadata cards covering Created, Author, OS / Arch, Entrypoint, and CMD',
      'Containers Using This Image tab to audit dependencies before deletion'
    ]
  },
  {
    id: 'images-run',
    number: '10',
    title: 'Visual Container Launcher',
    subtitle: 'Form-based runner with port mappings, volume binds, and .env variable paste',
    category: 'images',
    categoryLabel: 'Images',
    image: `${mediaPath}/10.images-run.png`,
    icon: 'play_arrow',
    badge: 'Launch Wizard',
    description:
      'Create and start containers directly from any image with an intuitive dialog. Configure host port mappings with duplicate validation (or 0 for random port assignment), mount host folders or volumes with read-only flags, and populate environment variables via key-value pairs or .env paste.',
    highlights: [
      'Port mappings editor with duplicate binding checks and random host port (0) support',
      'Volume mappings editor with host path picker, container path, and read-only toggle',
      'Environment variables editor with key-value pairs and direct .env file paste',
      'Confirmation guard protecting unsaved drafts before closing',
      'Eliminates error-prone docker run terminal flags'
    ]
  },
  {
    id: 'volumes-list',
    number: '11',
    title: 'Volume Fleet Manager & Creation',
    subtitle: 'Manage persistent Docker volumes, create named volumes, and track disk usage',
    category: 'volumes',
    categoryLabel: 'Volumes',
    image: `${mediaPath}/11.volumes-list.png`,
    icon: 'storage',
    badge: 'Volume Fleet',
    description:
      'Manage persistent Docker volumes across your engine. Create named volumes with custom drivers and optional host directory paths, track fleet disk usage, filter by usage, customize table columns, and prune unused volumes safely.',
    highlights: [
      'Create named Docker volumes with custom driver and host directory options',
      'Total fleet size calculation and per-volume disk consumption',
      'Segmented status filter: All, In Use, and Unused volumes',
      'One-click Prune Unused button to reclaim disk space safely',
      'Quick search (Ctrl/Cmd + F) and persistent table columns'
    ]
  },
  {
    id: 'volumes-files',
    number: '12',
    title: 'Volume Details & File Explorer',
    subtitle: 'Browse, preview, edit, save, and delete files inside Docker volumes with Monaco Editor',
    category: 'volumes',
    categoryLabel: 'Volumes',
    image: `${mediaPath}/12.volumes-files.png`,
    icon: 'inventory_2',
    badge: 'Volume Explorer',
    description:
      'Browse folder hierarchies and edit files stored inside persistent Docker volumes directly from your desktop. Inspect volume metadata (driver, mountpoint, created, ref count), filter folders, and edit files up to 10 MB with Monaco Editor while CatBee manages and removes the temporary alpine helper automatically.',
    highlights: [
      'Browse, preview, edit, save, and delete files inside Docker volumes in-app',
      'Integrated Monaco Editor with Cancel / Save controls and syntax highlighting',
      'Unified volume header showing size, driver, mountpoint path, and ref count',
      'Short-lived alpine helper container automatically cleaned up after each action',
      'Audit and modify persistent configs or data without manual docker cp commands'
    ]
  },
  {
    id: 'networks-list',
    number: '13',
    title: 'Network Topologies & Network Creation',
    subtitle: 'Inspect IPv4/IPv6 bridge, host, and overlay networks and create custom subnets',
    category: 'networks',
    categoryLabel: 'Networks',
    image: `${mediaPath}/13.networks-list.png`,
    icon: 'lan',
    badge: 'Topologies',
    description:
      'Visualize, create, and manage Docker networks across your engine. Create custom networks with driver selection, custom IPAM subnets, gateways, and IP ranges, filter by usage, and inspect IPv4/IPv6 CIDR assignments and container counts.',
    highlights: [
      'Create custom Docker networks with driver, subnet, gateway, and IP range options',
      'Driver badges (BRIDGE, NULL, HOST, OVERLAY) and network flags',
      'IPv4 and IPv6 subnet CIDRs alongside default gateway IP mappings',
      'Segmented filters: All, In Use, Unused, and one-click Prune Unused',
      'Unsaved network creation draft protection against accidental closure'
    ]
  },
  {
    id: 'networks-containers',
    number: '14',
    title: 'Network Connectivity & Connected Containers',
    subtitle: 'Inspect attached containers, IPv4/IPv6 CIDR addresses, and IPAM configuration',
    category: 'networks',
    categoryLabel: 'Networks',
    image: `${mediaPath}/14.networks-containers.png`,
    icon: 'hub',
    badge: 'IP Routing',
    description:
      'Inspect connected services on any network in a dedicated table alongside a full Configuration tab. Review container running states, short IDs, image tags, assigned IPv4 CIDR addresses, and uptimes to diagnose inter-service routing.',
    highlights: [
      'Connected containers table with live running state, ID, image, and uptime',
      'Per-container IPv4 address and CIDR prefix resolution',
      'Unified summary header with driver, created time, count, internal, and attachable flags',
      'Dedicated Configuration tab for deep driver, options, and IPAM inspection',
      'Verify network isolation and resolve multi-service connectivity issues'
    ]
  },
  {
    id: 'global-logs',
    number: '15',
    title: 'Unified Global Log Aggregator',
    subtitle: 'Multi-container timeline with 25K buffer, Wrap lines, Local dates, and regex filtering',
    category: 'observability',
    categoryLabel: 'Observability',
    image: `${mediaPath}/15.global-logs.png`,
    icon: 'analytics',
    badge: 'Global Stream',
    description:
      'Aggregate and stream logs across all active containers into a unified virtualized timeline with selectable buffers up to 25,000 lines. Pick containers from the filter drawer, toggle Structured logs for JSON entries (while Copy stays raw), search with regex or match-only filtering, and clear history per container.',
    highlights: [
      'Configurable virtualized buffer (5,000-25,000 lines) with live Docker event sync',
      'Optional Structured logs rendering for JSON objects with severity indicators',
      '16-color container badges for instant service identification across stacks',
      'Search toolbar with Aa, W, regex (.*), Filter to matches only, and clickable links',
      'Options menu for timestamps, Wrap lines, Local dates, and persistent Clear Logs'
    ]
  },
  {
    id: 'settings-general',
    number: '16',
    title: 'General Settings, Themes & Engine Modes',
    subtitle: 'Instant keyword search, Day/Night themes, pin limits, and engine discovery',
    category: 'settings',
    categoryLabel: 'Settings',
    image: `${mediaPath}/16.settings-general.png`,
    icon: 'tune',
    badge: 'General & Theme',
    description:
      'Configure startup behavior, toggle the Container Quick Switcher sidebar, set Maximum pinned containers (1-50), and choose between Day Theme or Night Theme with OS sync. Search across every setting instantly and pick CatBee Built-in, Auto (External First), or External Engine Only modes.',
    highlights: [
      'Instant keyword search jumping directly to any setting across all categories',
      'Configurable Maximum pinned containers (1-50) and Quick Switcher sidebar toggle',
      'Visual Day Theme and Night Theme previews with Sync with system or Manual control',
      'Engine mode selector: CatBee Built-in, Auto (External First), or External Engine Only',
      'Optional tcp://localhost:2375 daemon relay setting for legacy tools'
    ]
  },
  {
    id: 'settings-docker-engine',
    number: '17',
    title: 'Built-in Engine & BuildKit Builders',
    subtitle: 'Daemon lifecycle, endpoint & daemon.json inspection, context switching, and BuildKit cache',
    category: 'settings',
    categoryLabel: 'Settings',
    image: `${mediaPath}/17.settings-docker-engine.png`,
    icon: 'developer_board',
    badge: 'Docker Engine',
    description:
      'Control CatBee’s built-in container engine with live distro name, Engine/CLI versions, architecture, copyable pipe or socket endpoint, and daemon.json path. Start, stop, restart, reinstall, or uninstall the engine, switch Docker contexts, inspect BuildKit storage usage, and clear build cache.',
    highlights: [
      'Lifecycle controls to Start, Stop, Restart, Reinstall, and Uninstall the built-in engine',
      'Live Engine/CLI version cards, copyable endpoint, and daemon.json location',
      'Builders & BuildKit inspector with 20 GB GC storage limit and Clear build cache',
      'Multi-arch platform badges (amd64, arm64, riscv64, ppc64le, s390x, arm/v7, arm/v6)',
      'Visual Docker CLI context switching with conflicting DOCKER_HOST override detection'
    ]
  },
  {
    id: 'settings-kubernetes',
    number: '18',
    title: 'Local Kubernetes (kind) Clusters',
    subtitle: '1-8 node clusters, selectable versions, LoadBalancer support, and auto kubeconfig',
    category: 'settings',
    categoryLabel: 'Settings',
    image: `${mediaPath}/18.settings-kubernetes.png`,
    icon: 'hub',
    badge: 'Kubernetes',
    description:
      'Provision lightweight single-node or multi-node local Kubernetes clusters powered by kind directly inside Container Studio. Install the kind runtime in one click, pick Kubernetes versions (v1.29-v1.37), scale between 1 and 8 nodes, reset or stop clusters, and configure kubectl automatically.',
    highlights: [
      'One-click Kubernetes runtime (kind) install, start, stop, reset, and cancel',
      'Cluster Nodes slider from 1 control-plane node up to 8-node topologies',
      'Curated and live Kubernetes versions (v1.37.0 default) with Cluster reset notice',
      'Automatic kubeconfig context registration and LoadBalancer via cloud-provider-kind',
      'Optional Show system containers toggle to inspect kind nodes and kube-system'
    ]
  },
  {
    id: 'settings-troubleshoot',
    number: '19',
    title: 'Diagnostics, Purge & Clean Teardown',
    subtitle: 'Targeted cleanup, safe defaults reset, and complete uninstall teardown',
    category: 'settings',
    categoryLabel: 'Settings',
    image: `${mediaPath}/19.settings-troubleshoot.png`,
    icon: 'healing',
    badge: 'Troubleshoot',
    description:
      'Recover cleanly with four clearly scoped maintenance actions. Restart the Docker engine without losing data, purge stopped containers, dangling images, anonymous volumes, and BuildKit cache, reset CatBee settings while keeping workloads, or run Factory Reset & Teardown before uninstalling.',
    highlights: [
      'Restart Docker Engine cleanly without deleting containers, images, or volumes',
      'Clean / Purge Data to remove stopped containers, dangling images, volumes, and build cache',
      'Reset to Factory Defaults restoring configuration while preserving containers and images',
      'Factory Reset & Teardown cleanly removes kind cluster, built-in engine, and PATH entries',
      'Preserves external Docker engines, unrelated WSL distros, and other K8s clusters'
    ]
  },
  {
    id: 'settings-updates',
    number: '20',
    title: 'In-App Updates & Release Notes',
    subtitle: 'Channel-matched update checks, download progress, and full GitHub release highlights',
    category: 'settings',
    categoryLabel: 'Settings',
    image: `${mediaPath}/20.settings-updates.png`,
    icon: 'system_update',
    badge: 'Software Updates',
    description:
      'Check for stable or pre-release updates inside Container Studio and track real-time download progress right from the footer bar. Read GitHub release notes in the app, inspect commits via Compare changes, and open bug reports or feature requests.',
    highlights: [
      'Automatic channel-matched checks for Stable and Pre-release builds',
      'One-click download and restart-to-install on Windows (.exe) and Linux (.AppImage/.deb/.rpm)',
      'Full in-app GitHub release notes viewer with version and publish date',
      'Direct Compare changes, Report bug, Request feature, and GitHub release links',
      'Microsoft Store update detection and graceful engine shutdown before update restart'
    ]
  }
];

const tourModules = [
  { key: 'containers', label: 'Containers', icon: 'view_in_ar', count: 7, defaultId: 'containers-list' },
  { key: 'images', label: 'Images', icon: 'layers', count: 3, defaultId: 'images-list' },
  { key: 'volumes', label: 'Volumes', icon: 'storage', count: 2, defaultId: 'volumes-list' },
  { key: 'networks', label: 'Networks', icon: 'lan', count: 2, defaultId: 'networks-list' },
  { key: 'observability', label: 'Global Logs', icon: 'analytics', count: 1, defaultId: 'global-logs' },
  { key: 'settings', label: 'Settings', icon: 'tune', count: 5, defaultId: 'settings-general' }
];

const bentoFeatures = [
  {
    span: 'col-span-2',
    kicker: 'Storage & Internals',
    title: 'Files Explorer & In-App Monaco Editor',
    description:
      'Explore, preview, edit, save, and delete files up to 10 MB inside running containers and persistent volumes directly from your desktop with Monaco Editor — without manual docker cp or shell commands.',
    badge: 'Monaco Editor Inside',
    image: `${mediaPath}/5.containers-files.png`,
    tags: ['In-Container Files', 'Volume Filesystem', 'Monaco Editor', '10 MB Live Editing']
  },
  {
    span: 'col-span-1',
    kicker: 'Zero Latency',
    title: 'Real-Time Resource Pulse',
    description:
      'Live streaming Chart.js telemetry tracking CPU %, memory against configured limits, network throughput (Rx/Tx), and disk block I/O with hover inspection tooltips and automatic background throttling.',
    badge: 'Live Telemetry',
    image: `${mediaPath}/7.containers-stats.png`,
    tags: ['CPU %', 'Memory Limits', 'Network I/O', 'Disk Stats']
  },
  {
    span: 'col-span-1',
    kicker: 'Direct Access',
    title: 'Interactive Terminal & Search',
    description:
      'Drop straight into bash, sh, ash, or zsh with full xterm.js PTY emulation, built-in Find in terminal search, reconnect control, and live connection status.',
    badge: 'PTY Shell + Search',
    image: `${mediaPath}/6.containers-shell.png`,
    tags: ['xterm.js PTY', 'Terminal Search', 'ANSI Colors', 'One-Click Reconnect']
  },
  {
    span: 'col-span-1',
    kicker: 'Safe Configuration',
    title: 'Live Env, Mounts & Ports Recreation',
    description:
      'Edit environment variables (with raw .env paste), volume mounts, and TCP/UDP port mappings in place. Apply changes via safe Docker Engine recreation with automatic rollback protection.',
    badge: 'Rollback Protection',
    image: `${mediaPath}/3.containers-env.png`,
    tags: ['Raw .env Paste', 'Mount Bindings', 'Port Mappings', 'Rollback Guard']
  },
  {
    span: 'col-span-1',
    kicker: 'Fleet Control',
    title: 'Pinned Containers & Compose Stacks',
    description:
      'Pin priority containers into a top Pinned section (with configurable 1-50 limit), auto-group Docker Compose stacks with aggregate CPU & memory bars, and run coordinated start/stop or Compose-aware force recreation.',
    badge: 'Compose + Pins',
    image: `${mediaPath}/1.containers-list.png`,
    tags: ['Pinned Containers', 'Compose Grouping', 'Aggregate Metrics', 'Force Recreate']
  },
  {
    span: 'col-span-2',
    kicker: 'Fleet Observability',
    title: 'Unified Logs, Pop-Outs & Structured JSON',
    description:
      'Stream stdout and stderr across containers in a 25K-line timeline or pop out per-container log windows side by side with search and restart. Toggle Structured logs to inspect JSON payloads cleanly while copying raw lines.',
    badge: 'Fleet-Wide Search',
    image: `${mediaPath}/15.global-logs.png`,
    tags: ['Pop-Out Windows', 'Structured Logs', '25K Line Buffer', 'Match Isolation']
  },
  {
    span: 'col-span-1',
    kicker: 'Built-in Runtime',
    title: 'Built-in Engine & BuildKit Control',
    description:
      'Run containers without Docker Desktop using CatBee’s built-in WSL 2, Lima VM, or Rootless Linux engine. Inspect Engine/CLI versions, daemon.json, BuildKit cache limits, and switch Docker contexts.',
    badge: 'No Docker Desktop',
    image: `${mediaPath}/17.settings-docker-engine.png`,
    tags: ['WSL 2 / Lima / Rootless', 'BuildKit Cache', 'Context Switcher', 'daemon.json']
  },
  {
    span: 'col-span-1',
    kicker: 'Local Orchestration',
    title: '1-8 Node Local Kubernetes (kind)',
    description:
      'Install kind and launch multi-node local Kubernetes clusters inside CatBee with selectable releases, LoadBalancer support via cloud-provider-kind, and automatic catbee-desktop kubeconfig setup.',
    badge: 'Built-in kind',
    image: `${mediaPath}/18.settings-kubernetes.png`,
    tags: ['1-8 Cluster Nodes', 'Selectable Versions', 'Auto Kubeconfig', 'LoadBalancer Ready']
  },
  {
    span: 'col-span-1',
    kicker: 'Modular Settings',
    title: 'Searchable Settings & Themes',
    description:
      'Jump straight to any option across General, Resources, Engine, Kubernetes, and Troubleshoot with keyword search. Switch Day/Night themes or sync with your OS automatically.',
    badge: 'Cmd/Ctrl + ,',
    image: `${mediaPath}/16.settings-general.png`,
    tags: ['Settings Search', 'Day / Night Themes', 'Quick Switcher', 'Engine Modes']
  },
  {
    span: 'col-span-1',
    kicker: 'Safe Maintenance',
    title: 'Targeted Purge & Clean Teardown',
    description:
      'Restart the engine cleanly, reclaim stopped containers, dangling images, anonymous volumes, and BuildKit cache, reset defaults without data loss, or run Factory Reset & Teardown anytime.',
    badge: 'Clean Recovery',
    image: `${mediaPath}/19.settings-troubleshoot.png`,
    tags: ['Purge Data', 'Factory Defaults', 'Teardown Guard', 'CLI --uninstall']
  }
];

export default function ContainerStudioPage(): ReactNode {
  const [activeTourId, setActiveTourId] = useState<string>('containers-list');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const detectedOS = useSyncExternalStore(subscribeOS, getClientOSSnapshot, getServerOSSnapshot);
  const [userSelectedOS, setUserSelectedOS] = useState<PlatformKey | null>(null);
  const selectedOS = userSelectedOS ?? detectedOS;
  const [otherFormatsOpen, setOtherFormatsOpen] = useState<boolean>(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const subNavRef = useRef<HTMLDivElement>(null);
  const isFirstTourRender = useRef<boolean>(true);
  const [releaseInfo, setReleaseInfo] = useState<{
    version: string;
    publishedDate?: string;
    releaseUrl?: string;
    loading: boolean;
  }>({
    version: ContainerStudioConfig.DEFAULT_VERSION,
    releaseUrl: ContainerStudioConfig.LATEST_RELEASE_URL,
    loading: true
  });

  const activeTourScreen = studioScreens.find(s => s.id === activeTourId) ?? studioScreens[0];
  const activeTourModuleKey = activeTourScreen.category;
  const currentModuleScreens = studioScreens.filter(s => s.category === activeTourModuleKey);

  const primaryDownload = ContainerStudioConfig.getPrimaryDownload(selectedOS, releaseInfo.version);
  const allDownloads = ContainerStudioConfig.getAllDownloads(releaseInfo.version);

  const goToPrevTourScreen = useCallback(() => {
    setActiveTourId(prevId => {
      const idx = studioScreens.findIndex(s => s.id === prevId);
      const safeIdx = idx !== -1 ? idx : 0;
      const prevIdx = (safeIdx - 1 + studioScreens.length) % studioScreens.length;
      return studioScreens[prevIdx].id;
    });
  }, []);

  const goToNextTourScreen = useCallback(() => {
    setActiveTourId(prevId => {
      const idx = studioScreens.findIndex(s => s.id === prevId);
      const safeIdx = idx !== -1 ? idx : 0;
      const nextIdx = (safeIdx + 1) % studioScreens.length;
      return studioScreens[nextIdx].id;
    });
  }, []);

  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
  }, []);

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      if (touchStartXRef.current === null || touchStartYRef.current === null) return;
      const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
      const deltaY = e.changedTouches[0].clientY - touchStartYRef.current;

      // Minimum horizontal swipe distance of 35px, and must be predominantly horizontal
      if (Math.abs(deltaX) > 35 && Math.abs(deltaX) > Math.abs(deltaY) * 1.3) {
        if (deltaX < 0) {
          goToNextTourScreen();
        } else {
          goToPrevTourScreen();
        }
      }
      touchStartXRef.current = null;
      touchStartYRef.current = null;
    },
    [goToNextTourScreen, goToPrevTourScreen]
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOtherFormatsOpen(false);
      }
    };

    if (otherFormatsOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [otherFormatsOpen]);

  useEffect(() => {
    const controller = new AbortController();

    interface ReleasePayload {
      tag_name?: string;
      published_at?: string;
      html_url?: string;
    }

    const fetchJson = async <T,>(url: string, headers?: HeadersInit): Promise<T> => {
      const res = await fetch(url, { signal: controller.signal, headers });
      if (!res.ok) {
        throw new Error(`Failed to fetch release: ${res.status}`);
      }
      return res.json() as Promise<T>;
    };

    const applyRelease = (data: ReleasePayload) => {
      if (!controller.signal.aborted && data.tag_name) {
        setReleaseInfo({
          version: data.tag_name,
          publishedDate: data.published_at
            ? new Date(data.published_at).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
              })
            : undefined,
          releaseUrl: data.html_url || ContainerStudioConfig.LATEST_RELEASE_URL,
          loading: false
        });
      }
    };

    const loadLatestRelease = async () => {
      try {
        const primary = await fetchJson<{ data?: ReleasePayload }>(
          'https://api.catbee.in/v1/integrations/github/repos/catbee-technologies/catbee-container-studio/releases/latest',
          { Accept: 'application/json' }
        );
        if (primary?.data?.tag_name) {
          applyRelease(primary.data);
          return;
        }
      } catch {
        if (controller.signal.aborted) return;
      }

      try {
        const githubRelease = await fetchJson<ReleasePayload>(
          'https://api.github.com/repos/catbee-technologies/catbee-container-studio/releases/latest',
          { Accept: 'application/vnd.github+json' }
        );
        if (githubRelease?.tag_name) {
          applyRelease(githubRelease);
          return;
        }
      } catch {
        if (controller.signal.aborted) return;
      }

      if (!controller.signal.aborted) {
        setReleaseInfo(prev => ({ ...prev, loading: false }));
      }
    };

    void loadLatestRelease();

    return () => controller.abort();
  }, []);

  useEffect(() => {
    studioScreens.forEach(scr => {
      const img = new Image();
      img.src = scr.image;
    });
  }, []);

  useEffect(() => {
    if (isFirstTourRender.current) {
      isFirstTourRender.current = false;
      return;
    }
    const container = subNavRef.current;
    if (container) {
      const activeBtn = container.querySelector<HTMLElement>(`.${styles.subScreenChipActive}`);
      if (activeBtn) {
        const containerLeft = container.scrollLeft;
        const containerWidth = container.clientWidth;
        const btnLeft = activeBtn.offsetLeft;
        const btnWidth = activeBtn.offsetWidth;

        if (btnLeft < containerLeft) {
          container.scrollTo({ left: Math.max(0, btnLeft - 12), behavior: 'smooth' });
        } else if (btnLeft + btnWidth > containerLeft + containerWidth) {
          container.scrollTo({
            left: btnLeft + btnWidth - containerWidth + 12,
            behavior: 'smooth'
          });
        }
      }
    }
  }, [activeTourId]);

  const openLightbox = useCallback((id: string) => {
    const idx = studioScreens.findIndex(s => s.id === id);
    if (idx !== -1) {
      setLightboxIndex(idx);
    }
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(curr => {
      if (curr !== null && studioScreens[curr]) {
        setActiveTourId(studioScreens[curr].id);
      }
      return null;
    });
  }, []);

  const nextLightboxImage = useCallback(() => {
    setLightboxIndex(prev => (prev === null ? null : (prev + 1) % studioScreens.length));
  }, []);

  const prevLightboxImage = useCallback(() => {
    setLightboxIndex(prev => (prev === null ? null : (prev - 1 + studioScreens.length) % studioScreens.length));
  }, []);

  const lightboxTouchStartXRef = useRef<number | null>(null);
  const lightboxTouchStartYRef = useRef<number | null>(null);

  const handleLightboxTouchStart = useCallback((e: React.TouchEvent) => {
    lightboxTouchStartXRef.current = e.touches[0].clientX;
    lightboxTouchStartYRef.current = e.touches[0].clientY;
  }, []);

  const handleLightboxTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      if (lightboxTouchStartXRef.current === null || lightboxTouchStartYRef.current === null) return;
      const deltaX = e.changedTouches[0].clientX - lightboxTouchStartXRef.current;
      const deltaY = e.changedTouches[0].clientY - lightboxTouchStartYRef.current;

      if (Math.abs(deltaX) > 35 && Math.abs(deltaX) > Math.abs(deltaY) * 1.3) {
        if (deltaX < 0) {
          nextLightboxImage();
        } else {
          prevLightboxImage();
        }
      }
      lightboxTouchStartXRef.current = null;
      lightboxTouchStartYRef.current = null;
    },
    [nextLightboxImage, prevLightboxImage]
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextLightboxImage();
      if (e.key === 'ArrowLeft') prevLightboxImage();
    };

    window.addEventListener('keydown', handleKeyDown);
    if (lightboxIndex !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [lightboxIndex, closeLightbox, nextLightboxImage, prevLightboxImage]);

  return (
    <Layout
      title='CatBee Container Studio'
      description='A focused desktop control room with a built-in Docker engine, local Kubernetes (kind), bundled Docker CLI, and Monaco file editing.'
    >
      <main className={styles.page}>
        {/* ================= HERO SECTION ================= */}
        <section className={styles.hero}>
          <div className={styles.heroGrid} />
          <div className={clsx('container', styles.heroInner)}>
            <motion.div
              className={styles.heroCopy}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className={styles.eyebrow}>
                <span /> Built-in Engine • Kubernetes • Docker Control Room
              </p>

              <Heading as='h1'>
                Docker,
                <br />
                <em>Clearly in view.</em>
              </Heading>

              <p className={styles.heroLead}>
                CatBee Container Studio {releaseInfo.version} is a cross-platform desktop control room with an optional
                built-in container engine (WSL 2, Lima VM, Rootless Linux), local Kubernetes via kind, bundled Docker
                CLI, and Monaco file editing — no Docker Desktop required.
              </p>

              <div className={styles.heroActions}>
                <div className={styles.downloadButtonGroup} ref={dropdownRef}>
                  <Link
                    className={styles.primaryButton}
                    href={primaryDownload.url}
                    target='_blank'
                    rel='noopener noreferrer'
                  >
                    <CatbeeIcon name={primaryDownload.icon} size='small' />
                    <span className={styles.btnTextWrap}>
                      <span>{primaryDownload.label}</span>
                      <small className={styles.btnSubtext}>{primaryDownload.ext}</small>
                    </span>
                    <span className={styles.btnArrow}>↓</span>
                  </Link>

                  <button
                    type='button'
                    className={styles.dropdownToggleBtn}
                    onClick={() => setOtherFormatsOpen(prev => !prev)}
                    aria-label='Show all download formats and platforms'
                    aria-expanded={otherFormatsOpen}
                    title='Other formats & platforms'
                  >
                    <CatbeeIcon
                      name='expand_more'
                      size='small'
                      className={clsx(styles.dropdownChevron, otherFormatsOpen && styles.rotated)}
                    />
                  </button>

                  {otherFormatsOpen && (
                    <div className={styles.downloadDropdownMenu}>
                      <div className={styles.dropdownHeader}>
                        <span>Version {releaseInfo.version}</span>
                        <Link
                          href={releaseInfo.releaseUrl ?? ContainerStudioConfig.LATEST_RELEASE_URL}
                          target='_blank'
                          rel='noopener noreferrer'
                          className={styles.releaseNotesLink}
                        >
                          Release notes ↗
                        </Link>
                      </div>

                      <div className={styles.dropdownGrid}>
                        {/* Windows */}
                        <div className={styles.dropdownSection}>
                          <div className={styles.dropdownSectionTitle}>
                            <CatbeeIcon name='devicon-windows11-original' size='small' />
                            <span>Windows</span>
                          </div>
                          {allDownloads.windows.map(item => (
                            <Link
                              key={item.id}
                              href={item.url}
                              className={styles.dropdownItem}
                              onClick={() => setOtherFormatsOpen(false)}
                            >
                              <span>{item.label}</span>
                              <span className={styles.itemExt}>{item.ext}</span>
                            </Link>
                          ))}
                          <Link
                            href={ContainerStudioConfig.MICROSOFT_STORE_URL}
                            target='_blank'
                            rel='noopener noreferrer'
                            className={styles.dropdownItem}
                            onClick={() => setOtherFormatsOpen(false)}
                          >
                            <span>Microsoft Store</span>
                            <span className={styles.itemExt}>Store ↗</span>
                          </Link>
                        </div>

                        {/* macOS */}
                        <div className={styles.dropdownSection}>
                          <div className={styles.dropdownSectionTitle}>
                            <CatbeeIcon name='devicon-apple-original' size='small' />
                            <span>macOS</span>
                          </div>
                          {allDownloads.mac.map(item => (
                            <Link
                              key={item.id}
                              href={item.url}
                              className={styles.dropdownItem}
                              onClick={() => setOtherFormatsOpen(false)}
                            >
                              <span>{item.label}</span>
                              <span className={styles.itemExt}>{item.ext}</span>
                            </Link>
                          ))}
                        </div>

                        {/* Linux */}
                        <div className={styles.dropdownSection}>
                          <div className={styles.dropdownSectionTitle}>
                            <CatbeeIcon name='devicon-linux-plain' size='small' />
                            <span>Linux</span>
                          </div>
                          {allDownloads.linux.map(item => (
                            <Link
                              key={item.id}
                              href={item.url}
                              className={styles.dropdownItem}
                              onClick={() => setOtherFormatsOpen(false)}
                            >
                              <span>{item.label}</span>
                              <span className={styles.itemExt}>{item.ext}</span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {selectedOS === 'windows' && (
                  <MicrosoftButton
                    productId={ContainerStudioConfig.MICROSOFT_STORE_PRODUCT_ID}
                    className={styles.fullWidthBtn}
                  />
                )}

                {selectedOS === 'mac' && (
                  <Link
                    className={styles.outlineButton}
                    href={ContainerStudioConfig.getDownload('mac-zip', releaseInfo.version).url}
                    target='_blank'
                    rel='noopener noreferrer'
                  >
                    <CatbeeIcon name='folder_zip' size='small' />
                    <span>Universal Archive (.zip)</span>
                  </Link>
                )}

                {selectedOS === 'linux' && (
                  <Link
                    className={styles.outlineButton}
                    href={ContainerStudioConfig.getDownload('linux-appimage', releaseInfo.version).url}
                    target='_blank'
                    rel='noopener noreferrer'
                  >
                    <CatbeeIcon name='extension' size='small' />
                    <span>Universal AppImage</span>
                  </Link>
                )}

                <Link className={clsx(styles.outlineButton, styles.docsHeroBtn)} to={ContainerStudioConfig.DOCS_URL}>
                  <CatbeeIcon name='menu_book' size='small' />
                  <span>Documentation</span>
                  <span className={styles.btnArrow}>→</span>
                </Link>
              </div>

              <div className={styles.platforms}>
                <span className={styles.platformsLabel}>Platforms:</span>
                <button
                  type='button'
                  className={clsx(styles.platformTab, selectedOS === 'windows' && styles.activeTab)}
                  onClick={() => setUserSelectedOS('windows')}
                >
                  <CatbeeIcon name='devicon-windows11-original' size='small' />
                  <span>Windows</span>
                  {detectedOS === 'windows' && <span className={styles.detectedDot} title='Detected OS' />}
                </button>
                <i />
                <button
                  type='button'
                  className={clsx(styles.platformTab, selectedOS === 'mac' && styles.activeTab)}
                  onClick={() => setUserSelectedOS('mac')}
                >
                  <CatbeeIcon name='devicon-apple-original' size='small' />
                  <span>macOS</span>
                  {detectedOS === 'mac' && <span className={styles.detectedDot} title='Detected OS' />}
                </button>
                <i />
                <button
                  type='button'
                  className={clsx(styles.platformTab, selectedOS === 'linux' && styles.activeTab)}
                  onClick={() => setUserSelectedOS('linux')}
                >
                  <CatbeeIcon name='devicon-linux-plain' size='small' />
                  <span>Linux</span>
                  {detectedOS === 'linux' && <span className={styles.detectedDot} title='Detected OS' />}
                </button>
              </div>
            </motion.div>

            <motion.div
              className={styles.heroVisual}
              initial={{ opacity: 0, x: 30, rotate: 1 }}
              animate={{ opacity: 1, x: 0, rotate: 0 }}
              transition={{ duration: 1, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className={styles.visualLabel}>
                <span className={styles.statusDot} /> Docker Engine connected
              </div>
              <MouseTrackingWrapper
                initialX={50}
                initialY={50}
                resetOnLeave={false}
                smoothing={0.2}
                className={styles.screenshotFrame}
              >
                <button
                  type='button'
                  className={styles.imageTriggerBtn}
                  onClick={() => openLightbox('containers-list')}
                  aria-label='Inspect Containers List in fullscreen'
                >
                  <img
                    src={`${mediaPath}/1.containers-list.png`}
                    alt='CatBee Container Studio showing a list of running Docker containers'
                  />
                </button>
              </MouseTrackingWrapper>
              <div className={styles.visualNote}>Monitor and manage Docker resources from one desktop app.</div>
            </motion.div>
          </div>
        </section>

        {/* ================= VALUE TICKER ================= */}
        <section className={styles.tickerSection}>
          <div className={clsx('container', styles.tickerGrid)}>
            <div className={styles.tickerCard}>
              <div className={styles.tickerIcon}>
                <CatbeeIcon name='developer_board' size='medium' />
              </div>
              <div className={styles.tickerText}>
                <Heading as='h4'>Built-in Engine &amp; Kubernetes</Heading>
                <p>
                  Isolated WSL 2, Lima VM, or Rootless Docker engines plus local 1-8 node kind Kubernetes out of the
                  box.
                </p>
              </div>
            </div>

            <div className={styles.tickerCard}>
              <div className={styles.tickerIcon}>
                <CatbeeIcon name='bolt' size='medium' />
              </div>
              <div className={styles.tickerText}>
                <Heading as='h4'>Zero-Command Lifecycle</Heading>
                <p>
                  Compose grouping, force recreate with rollback guard, quick switcher sidebar, and bundled Docker CLI.
                </p>
              </div>
            </div>

            <div className={styles.tickerCard}>
              <div className={styles.tickerIcon}>
                <CatbeeIcon name='folder' size='medium' />
              </div>
              <div className={styles.tickerText}>
                <Heading as='h4'>Direct Files &amp; Monaco Editor</Heading>
                <p>Explore, inspect, and edit files inside running containers and volumes with Monaco Editor.</p>
              </div>
            </div>

            <div className={styles.tickerCard}>
              <div className={styles.tickerIcon}>
                <CatbeeIcon name='shield' size='medium' />
              </div>
              <div className={styles.tickerText}>
                <Heading as='h4'>100% Local &amp; Private</Heading>
                <p>
                  Direct Docker socket connection with corporate CA sync, zero external servers, and zero telemetry.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= INTERACTIVE STUDIO TOUR ================= */}
        <section className={styles.tourSection}>
          <div className={clsx('container', styles.tourContainer)}>
            <div className={styles.tourHeader}>
              <div className={styles.sectionKicker}>Interactive Product Experience</div>
              <Heading as='h2'>
                Explore all {studioScreens.length} dimensions
                <br />
                <span>of Container Studio.</span>
              </Heading>
              <p className={styles.tourLead}>
                Click through the modules below to inspect how Container Studio replaces messy CLI flags with a calm,
                unified desktop cockpit.
              </p>
            </div>

            {/* Tour Module Tabs */}
            <div className={styles.tourModuleTabsWrapper}>
              <div className={styles.tourModuleTabs}>
                {tourModules.map(module => {
                  const isActive = activeTourModuleKey === module.key;
                  return (
                    <button
                      key={module.key}
                      type='button'
                      className={clsx(styles.tourModuleButton, isActive && styles.tourModuleActive)}
                      onClick={() => setActiveTourId(module.defaultId)}
                    >
                      <CatbeeIcon name={module.icon} size='small' />
                      <span>{module.label}</span>
                      <span className={styles.moduleCountBadge}>{module.count}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sub-screen Selectors */}
            <div className={styles.tourSubNavWrapper}>
              <div className={styles.tourSubNav} ref={subNavRef}>
                {currentModuleScreens.map(scr => {
                  const isSelected = scr.id === activeTourId;
                  return (
                    <button
                      key={scr.id}
                      type='button'
                      className={clsx(styles.subScreenChip, isSelected && styles.subScreenChipActive)}
                      onClick={() => setActiveTourId(scr.id)}
                    >
                      <span className={styles.chipNum}>{scr.number}</span>
                      <span>{scr.badge ?? scr.title.split('&')[0].trim()}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interactive Showcase Window */}
            <div className={styles.tourShowcaseCard}>
              <div className={styles.tourWindowChrome}>
                <div className={styles.windowControls}>
                  <span className={styles.controlClose} />
                  <span className={styles.controlMinimize} />
                  <span className={styles.controlMaximize} />
                </div>
                <div className={styles.tourWindowTitle}>
                  <span>{activeTourScreen.categoryLabel}</span>
                  <span className={styles.titleDivider}>/</span>
                  <strong>{activeTourScreen.title}</strong>
                </div>
                <button
                  type='button'
                  className={styles.fullscreenTrigger}
                  onClick={() => openLightbox(activeTourScreen.id)}
                  title='Open full-screen image'
                  aria-label='Open full-screen image'
                >
                  <CatbeeIcon name='fullscreen' size='small' />
                </button>
              </div>

              <div className={styles.tourDisplayGrid}>
                <div className={styles.tourImageContainer} onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
                  <div className={styles.tourImageStage}>
                    <button
                      type='button'
                      className={clsx(styles.tourImageArrow, styles.tourImageArrowLeft)}
                      onClick={e => {
                        e.stopPropagation();
                        goToPrevTourScreen();
                      }}
                      aria-label='Previous screen'
                      title='Previous screen'
                    >
                      <CatbeeIcon name='chevron_left' size='medium' />
                    </button>

                    <button
                      type='button'
                      className={styles.tourImageWrapper}
                      onClick={() => openLightbox(activeTourScreen.id)}
                      aria-label={`Open ${activeTourScreen.title} in fullscreen`}
                    >
                      <AnimatePresence mode='popLayout'>
                        <motion.img
                          key={activeTourScreen.id}
                          src={activeTourScreen.image}
                          alt={activeTourScreen.title}
                          className={styles.tourImage}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.18, ease: 'easeInOut' }}
                          loading='eager'
                        />
                      </AnimatePresence>
                    </button>

                    <button
                      type='button'
                      className={clsx(styles.tourImageArrow, styles.tourImageArrowRight)}
                      onClick={e => {
                        e.stopPropagation();
                        goToNextTourScreen();
                      }}
                      aria-label='Next screen'
                      title='Next screen'
                    >
                      <CatbeeIcon name='chevron_right' size='medium' />
                    </button>

                    {/* Carousel Dots */}
                    <div className={styles.tourCarouselDots}>
                      {currentModuleScreens.map(scr => (
                        <button
                          key={scr.id}
                          type='button'
                          className={clsx(styles.tourDot, scr.id === activeTourId && styles.tourDotActive)}
                          onClick={() => setActiveTourId(scr.id)}
                          aria-label={`Go to ${scr.title}`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <div className={styles.tourMetaPanel}>
                  <div className={styles.tourMetaBadge}>
                    <CatbeeIcon name={activeTourScreen.icon} size='small' />
                    <span>{activeTourScreen.badge ?? activeTourScreen.categoryLabel}</span>
                  </div>

                  <Heading as='h3' className={styles.tourMetaTitle}>
                    {activeTourScreen.title}
                  </Heading>

                  <p className={styles.tourMetaSubtitle}>{activeTourScreen.subtitle}</p>

                  <p className={styles.tourMetaDesc}>{activeTourScreen.description}</p>

                  <div className={styles.tourHighlightsPills}>
                    {activeTourScreen.highlights.slice(0, 3).map((h, i) => (
                      <div key={i} className={styles.tourHighlightPill} title={h}>
                        <CatbeeIcon name='check_circle' size='small' />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>

                  <div className={styles.tourMetaActions}>
                    <button
                      type='button'
                      className={styles.primaryButton}
                      onClick={() => openLightbox(activeTourScreen.id)}
                    >
                      Inspect in Fullscreen <span>↗</span>
                    </button>
                    <span className={styles.shortcutHint}>
                      {activeTourScreen.number} of {studioScreens.length}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SUPERPOWERS BENTO GRID ================= */}
        <section className={styles.bentoSection}>
          <div className={clsx('container', styles.bentoInner)}>
            <div className={styles.bentoHeader}>
              <div className={styles.sectionKicker}>Engineered for Speed</div>
              <Heading as='h2'>
                Built to solve the real frustrations
                <br />
                <span>of Docker development.</span>
              </Heading>
              <p>
                From in-container filesystem exploration to unified global log streams, Container Studio eliminates the
                friction of containerized development.
              </p>
            </div>

            <div className={styles.bentoGrid}>
              {bentoFeatures.map((bento, index) => (
                <motion.article
                  key={index}
                  className={clsx(styles.bentoCard, styles[bento.span])}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.65, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className={styles.bentoCardTop}>
                    <div className={styles.bentoKicker}>{bento.kicker}</div>
                    <span className={styles.bentoBadge}>{bento.badge}</span>
                  </div>

                  <Heading as='h3' className={styles.bentoTitle}>
                    {bento.title}
                  </Heading>
                  <p className={styles.bentoDesc}>{bento.description}</p>

                  <div className={styles.bentoTags}>
                    {bento.tags.map(tag => (
                      <span key={tag} className={styles.bentoTag}>
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className={styles.bentoMediaWrap}>
                    <MouseTrackingWrapper
                      initialX={50}
                      initialY={50}
                      resetOnLeave={false}
                      smoothing={0.2}
                      className={styles.bentoMedia}
                    >
                      <button
                        type='button'
                        className={styles.imageTriggerBtn}
                        onClick={() => openLightbox(studioScreens.find(s => s.image === bento.image)?.id ?? '')}
                        aria-label={`Inspect ${bento.title} in fullscreen`}
                      >
                        <img src={bento.image} alt={bento.title} loading='lazy' />
                      </button>
                    </MouseTrackingWrapper>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* ================= ARCHITECTURE & TECH SPECS ================= */}
        <section className={styles.techSpecsSection}>
          <div className={clsx('container', styles.techSpecsInner)}>
            <div className={styles.techSpecsHeader}>
              <div className={styles.sectionKicker}>Built for Developer Trust</div>
              <Heading as='h2'>
                Engineered for speed,
                <br />
                <span>privacy, and reliability.</span>
              </Heading>
              <p>
                CatBee Container Studio v1.x.x combines a direct desktop Docker workspace with an optional built-in
                container engine, local Kubernetes, and bundled Docker CLI — with no cloud proxies or telemetry.
              </p>
            </div>

            <div className={styles.specsGrid}>
              <div className={styles.specCard}>
                <div className={styles.specIcon}>
                  <CatbeeIcon name='developer_board' size='large' />
                </div>
                <Heading as='h3'>Built-in Container Engine</Heading>
                <p>
                  Run containers without Docker Desktop using an isolated WSL 2 Alpine distro (Windows), Lima VM with
                  Apple Virtualization &amp; Rosetta 2 (macOS), or native Rootless Docker (Linux).
                </p>
              </div>

              <div className={styles.specCard}>
                <div className={styles.specIcon}>
                  <CatbeeIcon name='hub' size='large' />
                </div>
                <Heading as='h3'>Local Kubernetes (kind)</Heading>
                <p>
                  Launch 1-8 node Kubernetes clusters on the built-in engine with selectable versions, automatic
                  kubeconfig setup, and LoadBalancer support via cloud-provider-kind.
                </p>
              </div>

              <div className={styles.specCard}>
                <div className={styles.specIcon}>
                  <CatbeeIcon name='terminal' size='large' />
                </div>
                <Heading as='h3'>Bundled Docker CLI &amp; Contexts</Heading>
                <p>
                  Bundles the standalone Docker CLI in `~/.catbee/bin`, manages the `catbee-desktop` context, and
                  translates Windows host bind-mount paths automatically.
                </p>
              </div>

              <div className={styles.specCard}>
                <div className={styles.specIcon}>
                  <CatbeeIcon name='devicon-electron-original' size='large' />
                </div>
                <Heading as='h3'>Electron + Angular Architecture</Heading>
                <p>
                  Powered by Angular Signals, Signal Forms, Monaco Editor, xterm.js, Chart.js, and TanStack Virtual.
                  Includes a collapsible Container Quick Switcher sidebar and searchable JSON inspect viewer.
                </p>
              </div>

              <div className={styles.specCard}>
                <div className={styles.specIcon}>
                  <CatbeeIcon name='vpn_lock' size='large' />
                </div>
                <Heading as='h3'>Proxies &amp; Corporate CA Sync</Heading>
                <p>
                  Independent Engine and Container HTTP/HTTPS/SOCKS5 proxies, automatic Windows/macOS Root CA trust
                  sync, `~/.docker/certs.d` mirroring, and VPN-friendly MTU clamping.
                </p>
              </div>

              <div className={styles.specCard}>
                <div className={styles.specIcon}>
                  <CatbeeIcon name='tune' size='large' />
                </div>
                <Heading as='h3'>Modular Settings &amp; Updates</Heading>
                <p>
                  Searchable Settings across General, Resources, Engine, Kubernetes, and Troubleshoot, live
                  `daemon.json` &amp; BuildKit cache inspector, and in-app updates with GitHub release notes.
                </p>
              </div>

              <div className={styles.specCard}>
                <div className={styles.specIcon}>
                  <CatbeeIcon name='cleaning_services' size='large' />
                </div>
                <Heading as='h3'>Clean Teardown &amp; Recovery</Heading>
                <p>
                  Restart the engine, prune unused resources, restore factory defaults, or run a complete Factory Reset
                  &amp; Teardown from Settings or via `--factory-reset` / `--uninstall`.
                </p>
              </div>

              <div className={styles.specCard}>
                <div className={styles.specIcon}>
                  <CatbeeIcon name='lock' size='large' />
                </div>
                <Heading as='h3'>Direct Socket &amp; 100% Private</Heading>
                <p>
                  Communicates directly with built-in or external Docker daemons (Docker Desktop, Rancher, Colima,
                  Podman) via local sockets or named pipes. Zero accounts and zero telemetry.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= DOWNLOAD CALL TO ACTION ================= */}
        <section className={styles.downloadBand}>
          <div className={clsx('container', styles.download)}>
            <div className={styles.downloadContent}>
              <div className={styles.sectionKicker}>Get Started Today</div>
              <Heading as='h2'>
                Take full control of Docker
                <br />
                <span>from your desktop.</span>
              </Heading>
              <p className={styles.downloadLead}>
                Available for Windows, macOS, and Linux. Free and open source under the MIT License — with full docs for
                built-in engines, Docker CLI, and Kubernetes.
              </p>

              <div className={styles.downloadActions}>
                <Link className={styles.primaryButton} to={ContainerStudioConfig.DOCS_URL}>
                  <CatbeeIcon name='menu_book' size='small' />
                  <span>Read Documentation</span>
                </Link>
                <Link
                  className={styles.outlineButton}
                  href='https://github.com/catbee-technologies/catbee-container-studio'
                  target='_blank'
                  rel='noopener noreferrer'
                >
                  <CatbeeIcon name='devicon-github-original' size='small' />
                  <span>Source Code</span>
                </Link>
              </div>
            </div>

            <div className={styles.downloadBadgesCard}>
              <div className={styles.badgeCardHeader}>
                <CatbeeIcon name='verified' size='small' />
                <span>Release Information</span>
              </div>
              <ul className={styles.releaseList}>
                <li>
                  <span>Latest Release</span>
                  <Link
                    href={releaseInfo.releaseUrl ?? ContainerStudioConfig.LATEST_RELEASE_URL}
                    target='_blank'
                    rel='noopener noreferrer'
                    className={styles.releaseBadgeLink}
                  >
                    <strong>{releaseInfo.version}</strong>
                    <span className={styles.releaseBadgeArrow}>↗</span>
                  </Link>
                </li>
                {releaseInfo.publishedDate && (
                  <li>
                    <span>Published</span>
                    <strong>{releaseInfo.publishedDate}</strong>
                  </li>
                )}
                <li>
                  <span>Documentation</span>
                  <Link to={ContainerStudioConfig.DOCS_URL} className={styles.releaseBadgeLink}>
                    <strong>Container Studio Docs</strong>
                    <span className={styles.releaseBadgeArrow}>→</span>
                  </Link>
                </li>
                <li>
                  <span>Engines</span>
                  <strong>Built-in (WSL 2 / Lima / Rootless) • External • kind K8s</strong>
                </li>
                <li>
                  <span>License</span>
                  <strong>MIT Open Source</strong>
                </li>
                <li>
                  <span>Platforms</span>
                  <strong>Windows • macOS • Linux</strong>
                </li>
                <li>
                  <span>Framework</span>
                  <strong>Electron • Angular • Monaco Editor • Dockerode</strong>
                </li>
              </ul>

              <div className={styles.platformDownloadsGrid}>
                <div className={styles.platformDownloadsTitle}>
                  <CatbeeIcon name='download' size='small' />
                  <span>Direct Downloads ({releaseInfo.version})</span>
                </div>

                <div className={styles.platformDownloadRow}>
                  <span className={styles.platformName}>
                    <CatbeeIcon name='devicon-windows11-original' size='small' />
                    Windows
                  </span>
                  <div className={styles.platformFormats}>
                    {allDownloads.windows.map(item => (
                      <Link key={item.id} href={item.url} className={styles.formatPill}>
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className={styles.platformDownloadRow}>
                  <span className={styles.platformName}>
                    <CatbeeIcon name='devicon-apple-original' size='small' />
                    macOS
                  </span>
                  <div className={styles.platformFormats}>
                    {allDownloads.mac.map(item => (
                      <Link key={item.id} href={item.url} className={styles.formatPill}>
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className={styles.platformDownloadRow}>
                  <span className={styles.platformName}>
                    <CatbeeIcon name='devicon-linux-plain' size='small' />
                    Linux
                  </span>
                  <div className={styles.platformFormats}>
                    {allDownloads.linux.map(item => (
                      <Link key={item.id} href={item.url} className={styles.formatPill}>
                        {item.ext}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= HIGH-DEFINITION FULLSCREEN LIGHTBOX MODAL ================= */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div
              className={styles.lightboxBackdrop}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeLightbox}
            >
              <motion.div
                className={styles.lightboxModal}
                initial={{ scale: 0.94, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.94, opacity: 0 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                onClick={e => e.stopPropagation()}
              >
                {/* Lightbox Top Bar */}
                <div className={styles.lightboxHeader}>
                  <div className={styles.lightboxTitleInfo}>
                    <span className={styles.lightboxIndexBadge}>
                      {studioScreens[lightboxIndex].number} of {studioScreens.length}
                    </span>
                    <strong className={styles.lightboxTitleText}>{studioScreens[lightboxIndex].title}</strong>
                    <span className={styles.lightboxCategoryTag}>{studioScreens[lightboxIndex].categoryLabel}</span>
                  </div>

                  <div className={styles.lightboxActions}>
                    <div className={styles.lightboxShortcutInfo}>
                      <span className={styles.shortcutKeyGroup}>
                        <kbd>←</kbd>
                        <kbd>→</kbd>
                        <span>Navigate</span>
                      </span>
                      <span className={styles.shortcutDivider}>•</span>
                      <span className={styles.shortcutKeyGroup}>
                        <kbd>Esc</kbd>
                        <span>Close</span>
                      </span>
                    </div>

                    <button
                      type='button'
                      className={styles.lightboxCloseBtn}
                      onClick={closeLightbox}
                      title='Close preview (Esc)'
                      aria-label='Close preview'
                    >
                      <CatbeeIcon name='close' size='small' />
                    </button>
                  </div>
                </div>

                {/* Lightbox Media Stage */}
                <div
                  className={styles.lightboxMediaStage}
                  onTouchStart={handleLightboxTouchStart}
                  onTouchEnd={handleLightboxTouchEnd}
                >
                  <button
                    type='button'
                    className={clsx(styles.lightboxNavBtn, styles.lightboxPrevBtn)}
                    onClick={e => {
                      e.stopPropagation();
                      prevLightboxImage();
                    }}
                    title='Previous image (Left arrow)'
                    aria-label='Previous image'
                  >
                    <CatbeeIcon name='chevron_left' size='large' />
                  </button>

                  <div className={styles.lightboxImageContainer}>
                    <img
                      src={studioScreens[lightboxIndex].image}
                      alt={studioScreens[lightboxIndex].title}
                      className={styles.lightboxImage}
                      loading='eager'
                    />
                  </div>

                  <button
                    type='button'
                    className={clsx(styles.lightboxNavBtn, styles.lightboxNextBtn)}
                    onClick={e => {
                      e.stopPropagation();
                      nextLightboxImage();
                    }}
                    title='Next image (Right arrow)'
                    aria-label='Next image'
                  >
                    <CatbeeIcon name='chevron_right' size='large' />
                  </button>
                </div>

                {/* Lightbox Footer Details */}
                <div className={styles.lightboxFooter}>
                  <div className={styles.lightboxDescWrap}>
                    <p className={styles.lightboxDescription}>{studioScreens[lightboxIndex].description}</p>
                    <div className={styles.lightboxHighlightsPills}>
                      {studioScreens[lightboxIndex].highlights.map((h, i) => (
                        <span key={i} className={styles.lightboxHighlightPill}>
                          <CatbeeIcon name='check' size='small' />
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </Layout>
  );
}

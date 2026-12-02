export interface Question {
  id: string;
  lesson: string; // slug this question belongs to
  prompt: string;
  options: string[];
  answer: number; // index
  explain: string;
}

export const questions: Question[] = [
  {
    id: "q1",
    lesson: "rack-anatomy",
    prompt: "How tall is one rack unit (1U)?",
    options: ["1.75 in (44.45 mm)", "1 in (25.4 mm)", "2 in (50.8 mm)", "42 in"],
    answer: 0,
    explain:
      "1U = 1.75 inches = 44.45 mm. A full rack is 42U, so ~73 inches of usable height.",
  },
  {
    id: "q2",
    lesson: "rack-anatomy",
    prompt: "Why do servers have two PSUs on two PDUs?",
    options: [
      "To double the wattage",
      "So a single cord/PDU loss never drops the node",
      "To run 220V and 110V at once",
      "To cool the power supplies",
    ],
    answer: 1,
    explain:
      "A/B feeds give redundancy: losing one utility path or PDU is a non-event because the other PSU keeps the node alive.",
  },
  {
    id: "q3",
    lesson: "server-board",
    prompt: "What is the BMC's main job?",
    options: [
      "Run the guest OS",
      "Out-of-band management even when the host CPU is off",
      "Store the OS image",
      "Accelerate the GPU",
    ],
    answer: 1,
    explain:
      "The Baseboard Management Controller is an always-on microcontroller that can power-cycle, read sensors and mount virtual media with the main CPU powered down.",
  },
  {
    id: "q4",
    lesson: "gpu-board",
    prompt: "PCIe 5.0 x16 gives roughly how much bandwidth each direction?",
    options: ["~64 GB/s", "~6 GB/s", "~640 GB/s", "~1 GB/s"],
    answer: 0,
    explain:
      "PCIe 5.0 x16 ≈ 64 GB/s per direction — the pipe between host memory and GPU memory.",
  },
  {
    id: "q5",
    lesson: "gpu-cluster",
    prompt: "What does NVLink/NVSwitch provide over PCIe?",
    options: [
      "Higher GPU clock speeds",
      "Much higher GPU-to-GPU bandwidth (~900 GB/s)",
      "More VRAM",
      "Lower power draw",
    ],
    answer: 1,
    explain:
      "NVSwitch cross-connects GPUs at ~900 GB/s so tensors split across cards with little penalty — far faster than PCIe.",
  },
  {
    id: "q6",
    lesson: "storage-tiers",
    prompt: "Which tier is HTTP-addressed and effectively infinite/cheap?",
    options: ["Local NVMe", "SAN block", "Object storage", "CPU cache"],
    answer: 2,
    explain:
      "Object stores (S3-style) are addressed by URL over HTTP, scale infinitely and are the cheap default for backups and datasets.",
  },
  {
    id: "q7",
    lesson: "top-of-rack",
    prompt: "In a ToR switch, what is 'oversubscription'?",
    options: [
      "The ratio of downlink to uplink bandwidth",
      "The number of VLANs",
      "The switch's clock speed",
      "The cable length",
    ],
    answer: 0,
    explain:
      "48×25G down / 8×100G up = 6:1 oversubscription. It is the structural bandwidth ratio of the rack.",
  },
  {
    id: "q8",
    lesson: "spine-leaf",
    prompt: "Why does a Clos/spine-leaf fabric scale better than a tree?",
    options: [
      "It uses fewer cables",
      "Every leaf has N equal-cost paths to every spine (ECMP)",
      "It needs no switches",
      "It runs at layer 1",
    ],
    answer: 1,
    explain:
      "Any spine can fail without changing topology; ECMP spreads traffic over all paths and bisection bandwidth stays flat as you add spines.",
  },
  {
    id: "q9",
    lesson: "power-cooling",
    prompt: "A PUE of 1.2 means…",
    options: [
      "20% of power is lost to cooling/overhead",
      "Power is 120% efficient",
      "The data center is 1.2 MW",
      "Chips run at 1.2V",
    ],
    answer: 0,
    explain:
      "PUE = facility energy / IT energy. 1.2 means for every 1W at the chips, 0.2W goes to cooling and losses.",
  },
  {
    id: "q10",
    lesson: "liquid-cooling",
    prompt: "Why is 'warm water' (30–45 °C) enough for liquid cooling?",
    options: [
      "Chips only work when warm",
      "Water carries thousands of times more heat than air per volume",
      "It is cheaper to heat water",
      "Warm water flows faster",
    ],
    answer: 1,
    explain:
      "Water's heat capacity/volume is ~3,500× air, so even warm water removes megawatts — no chillers, PUE toward 1.1.",
  },
  {
    id: "q11",
    lesson: "bare-metal-provisioning",
    prompt: "What does a blank node use to get its first OS image?",
    options: [
      "A USB stick",
      "PXE boot via DHCP + TFTP/HTTP",
      "The BMC's hard disk",
      "It cannot; you must install manually",
    ],
    answer: 1,
    explain:
      "The NIC's PXE ROM DHCP-requests a boot file; DHCP points at a TFTP/HTTP server that serves the kernel + initram.",
  },
  {
    id: "q12",
    lesson: "bare-metal-provisioning",
    prompt: "What does cloud-init do after the installer kernel boots?",
    options: [
      "Re-flashes the BMC",
      "Sets hostname, users, keys and joins the cluster from a config blob",
      "Partitions the GPU memory",
      "Encrypts the network",
    ],
    answer: 1,
    explain:
      "cloud-init/Ignition apply identity + bootstrap (hostname, SSH keys, runcmd) from a tiny config — the same file provisions 1 or 10,000 nodes.",
  },
  {
    id: "q13",
    lesson: "hypervisors",
    prompt: "How do containers differ from VMs?",
    options: [
      "Containers share the host kernel; VMs each run a full guest kernel",
      "Containers are always faster",
      "VMs cannot use the network",
      "They are identical",
    ],
    answer: 0,
    explain:
      "Containers isolate processes on the shared host kernel (denser, lighter); VMs virtualize hardware and run their own kernel (stronger boundary).",
  },
  {
    id: "q14",
    lesson: "kubernetes-node",
    prompt: "In Kubernetes, what advertises a GPU as a schedulable resource?",
    options: [
      "The kubelet device plugin (nvidia.com/gpu)",
      "The DNS server",
      "The container runtime's cache",
      "The scheduler's clock",
    ],
    answer: 0,
    explain:
      "A device plugin advertises nvidia.com/gpu as an extended resource; the scheduler then bins-packs pods that request it.",
  },
  {
    id: "q15",
    lesson: "observability",
    prompt: "Which is NOT one of the three core observability signals?",
    options: ["Metrics", "Traces", "Logs", "Backups"],
    answer: 3,
    explain:
      "Metrics, logs and traces are the three pillars. Backups are data protection, not telemetry.",
  },
  {
    id: "q16",
    lesson: "rack-to-region",
    prompt: "A 'region' is best described as…",
    options: [
      "A single rack",
      "Several availability zones (data centers) tied by a backbone",
      "One server",
      "A single ToR switch",
    ],
    answer: 1,
    explain:
      "A region groups multiple AZs (buildings) with low-latency links so services can replicate across failure domains.",
  },
];
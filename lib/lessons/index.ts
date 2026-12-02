import type { Course, Lesson, SceneObject, Step, Vec3 } from "./types";

/* ------------------------------------------------------------------ *
 * Small builders keep the lesson data terse and readable.
 * ------------------------------------------------------------------ */

const rack = (id: string, pos: Vec3, label = "Rack"): SceneObject => ({
  id,
  kind: "rack",
  pos,
  label,
  size: [1, 6, 1.4],
});

const server = (id: string, pos: Vec3, label = "Server"): SceneObject => ({
  id,
  kind: "server",
  pos,
  label,
  size: [0.86, 0.5, 1.2],
});

const gpu = (id: string, pos: Vec3, label = "GPU board"): SceneObject => ({
  id,
  kind: "gpu",
  pos,
  label,
  size: [0.8, 0.16, 1.1],
});

const sw = (id: string, pos: Vec3, label = "ToR switch"): SceneObject => ({
  id,
  kind: "switch",
  pos,
  label,
  size: [0.86, 0.35, 1.2],
});

const pdu = (id: string, pos: Vec3): SceneObject => ({
  id,
  kind: "pdu",
  pos,
  label: "PDU",
  size: [0.18, 5.4, 0.3],
});

const cooling = (id: string, pos: Vec3, label = "CRAC unit"): SceneObject => ({
  id,
  kind: "cooling",
  pos,
  label,
  size: [1.2, 2.4, 1.2],
});

const cable = (id: string, pos: Vec3, label = "cable"): SceneObject => ({
  id,
  kind: "cable",
  pos,
  label,
});

const floor = (id: string, pos: Vec3, size: Vec3): SceneObject => ({
  id,
  kind: "floor",
  pos,
  size,
});

const user = (id: string, pos: Vec3, label = "Users"): SceneObject => ({
  id,
  kind: "user",
  pos,
  label,
});

const region = (id: string, pos: Vec3, label = "Region"): SceneObject => ({
  id,
  kind: "region",
  pos,
  label,
});

const blade = (id: string, pos: Vec3, label = "Blade"): SceneObject => ({
  id,
  kind: "blade",
  pos,
  label,
  size: [0.86, 0.22, 1.2],
});

const storageUnit = (id: string, pos: Vec3, label = "Storage array"): SceneObject => ({
  id,
  kind: "storage",
  pos,
  label,
  size: [0.9, 1.4, 1.2],
});

const ups = (id: string, pos: Vec3, label = "UPS"): SceneObject => ({
  id,
  kind: "ups",
  pos,
  label,
  size: [0.9, 2, 1],
});

const generator = (id: string, pos: Vec3, label = "Generator"): SceneObject => ({
  id,
  kind: "generator",
  pos,
  label,
  size: [2.4, 1.6, 1.4],
});

const router = (id: string, pos: Vec3, label = "Core router"): SceneObject => ({
  id,
  kind: "router",
  pos,
  label,
  size: [0.9, 0.5, 1.2],
});

const firewall = (id: string, pos: Vec3, label = "Firewall"): SceneObject => ({
  id,
  kind: "firewall",
  pos,
  label,
  size: [0.9, 0.5, 1.2],
});

const lb = (id: string, pos: Vec3, label = "Load balancer"): SceneObject => ({
  id,
  kind: "lb",
  pos,
  label,
  size: [0.9, 0.5, 1.2],
});

const chiller = (id: string, pos: Vec3, label = "Chiller"): SceneObject => ({
  id,
  kind: "chiller",
  pos,
  label,
  size: [2.2, 1.8, 2.2],
});

const tape = (id: string, pos: Vec3, label = "Tape library"): SceneObject => ({
  id,
  kind: "tape",
  pos,
  label,
  size: [0.9, 1.6, 1.2],
});

const cpu = (id: string, pos: Vec3, label = "CPU"): SceneObject => ({
  id,
  kind: "cpu",
  pos,
  label,
  size: [0.8, 0.14, 0.8],
});

const ram = (id: string, pos: Vec3, label = "DIMM"): SceneObject => ({
  id,
  kind: "ram",
  pos,
  label,
  size: [0.08, 0.9, 1.1],
});

/* ================================================================== *
 * CHAPTER 1 — FOUNDATIONS
 * ================================================================== */

const anatomyWorld: SceneObject[] = [
  floor("floor", [0, -0.15, 0], [6, 0.3, 6]),
  rack("rack", [0, 0, 0], "42U rack"),
  sw("tor", [0, 5.2, 0], "Top-of-rack switch"),
  server("srv1", [0, 4.3, 0], "Server 01"),
  server("srv2", [0, 3.6, 0], "Server 02"),
  server("srv3", [0, 2.9, 0], "Server 03"),
  server("srv4", [0, 2.2, 0], "Server 04"),
  pdu("pdu", [0.62, 2.7, 0]),
  cooling("cool", [-2.4, 0, 0], "Rear cooling"),
];

const anatomy: Lesson = {
  slug: "rack-anatomy",
  title: "Anatomy of a rack",
  summary:
    "A rack is just a 42U steel frame. Everything a data center does is stacked inside it.",
  chapter: "foundations",
  tags: ["rack", "42U", "U height"],
  world: anatomyWorld,
  steps: [
    {
      title: "The empty frame",
      caption:
        "A standard server rack is 42 rack-units tall. One U = 1.75 inches (44.45 mm). Width is standardised at 19 inches so any vendor's gear fits.",
      focus: ["rack", "floor"],
      callout: "1U = 44.45 mm",
    },
    {
      title: "Stack the compute",
      caption:
        "Servers slide in as 1U–4U trays. Dense compute (GPU nodes) is usually 4U. Each tray is independently serviceable — you pull one, the rest keep running.",
      focus: ["srv1", "srv2", "srv3", "srv4"],
    },
    {
      title: "Add the network",
      caption:
        "A Top-of-Rack (ToR) switch sits at the top and fans one uplink out to every server's NIC. This is the single most important box for east-west traffic.",
      focus: ["tor"],
      code: {
        lang: "bash",
        title: "What a ToR looks like from the OS",
        code: `# a ToR switch is itself a Linux box (SONiC / Cumulus / EOS)
$ show lldp neighbors
Port      Neighbor        NeighborPort
Ethernet1 server01-eth0  eth0
Ethernet2 server02-eth0  eth0
Ethernet3 server03-eth0  eth0
Ethernet49 spine01       Ethernet1/1   # uplink`,
        note: "Modern switches run Linux, so the same tooling you use on servers works on the network.",
      },
    },
    {
      title: "Route power in",
      caption:
        "A vertical PDU (power distribution unit) runs up the side and feeds each server. Two PDUs = A/B power feeds so a single cord loss never drops a node.",
      focus: ["pdu"],
    },
    {
      title: "Cooling from behind",
      caption:
        "Rear-door or in-row cooling pulls hot air out. Racks are arranged in cold-aisle / hot-aisle rows so intake and exhaust never mix.",
      focus: ["cool"],
      callout: "cold aisle ↔ hot aisle",
    },
  ],
};

/* ================================================================== *
 * CHAPTER 2 — HARDWARE
 * ================================================================== */

const boardWorld: SceneObject[] = [
  floor("floor", [0, -0.15, 0], [6, 0.3, 5]),
  server("chassis", [0, 0.4, 0], "2U chassis"),
  gpu("gpu", [0, 1.15, 0], "GPU board"),
  sw("nic", [0, 0.4, -1.1], "NIC / BMC"),
];

const board: Lesson = {
  slug: "server-board",
  title: "Inside the server board",
  summary:
    "CPU, RAM, NIC and a PCIe GPU all hang off one printed circuit board.",
  chapter: "hardware",
  tags: ["motherboard", "PCIe", "BMC"],
  world: boardWorld,
  steps: [
    {
      title: "The chassis",
      caption:
        "A 2U server is a sheet-metal box. Inside is a single motherboard that everything plugs into.",
      focus: ["chassis", "floor"],
    },
    {
      title: "CPU + RAM",
      caption:
        "The CPU socket sits centre-board with 8–24 DIMM slots around it. Memory bandwidth, not clock speed, is usually the bottleneck for data-center workloads.",
      focus: ["chassis"],
      code: {
        lang: "bash",
        title: "Inspect the board from Linux",
        code: `$ lscpu | grep -E 'Model name|Socket|Core'
Model name:  AMD EPYC 9654 96-Core Processor
Socket(s): 2
$ sudo dmidecode -t memory | grep -E 'Size|Speed' | sort -u
Size: 64 GB
Speed: 4800 MT/s`,
        note: "dmidecode reads the SMBIOS tables the firmware exposes — no vendor tools needed.",
      },
    },
    {
      title: "The PCIe GPU",
      caption:
        "The GPU is a separate board that drops into a PCIe x16 slot. PCIe 5.0 x16 = ~64 GB/s each direction — the pipe between CPU memory and GPU memory.",
      focus: ["gpu"],
      callout: "PCIe 5.0 x16 ≈ 64 GB/s",
    },
    {
      title: "The BMC",
      caption:
        "A tiny always-on microcontroller (the BMC) runs the Baseboard Management Controller. It can power-cycle the host, read sensors and mount a virtual disk even when the main CPU is off.",
      focus: ["nic"],
      code: {
        lang: "bash",
        title: "Talk to the BMC over the network",
        code: `$ ipmitool -I lanplus -H bmc.lab.local -U admin chassis power status
Chassis Power is on
$ ipmitool -I lanplus -H bmc.lab.local -U admin sel list
1 | 01-01-2024 12:00:01 | Power Unit #0x01 | Power off/down`,
        note: "This out-of-band path is how you provision a machine that has no OS yet.",
      },
    },
  ],
};

const gpuWorld: SceneObject[] = [
  floor("floor", [0, -0.15, 0], [6, 0.3, 5]),
  gpu("pcb", [0, 0.5, 0], "GPU PCB"),
  gpu("die", [0, 0.9, 0], "GPU die"),
  gpu("vram", [0, 0.9, -0.8], "VRAM"),
  sw("pcie", [0, 0.2, 1.2], "PCIe fingers"),
];

const gpuBoard: Lesson = {
  slug: "gpu-board",
  title: "Anatomy of a GPU board",
  summary:
    "A GPU is a PCB with a big parallel die, a ring of memory, and a PCIe edge connector.",
  chapter: "hardware",
  tags: ["GPU", "VRAM", "CUDA cores"],
  world: gpuWorld,
  steps: [
    {
      title: "The PCB",
      caption:
        "The board is a multi-layer PCB. Power arrives on the PCIe edge and 12VHPWR, then VRMs condition it to ~1V for the die.",
      focus: ["pcb", "floor"],
    },
    {
      title: "The die",
      caption:
        "The GPU die holds thousands of small cores (CUDA / stream processors) grouped into SMs. It is throughput-first: deep pipelines, high latency tolerance.",
      focus: ["die"],
      callout: "thousands of cores",
    },
    {
      title: "The memory ring",
      caption:
        "GDDR6/HBM chips ring the die on a very wide bus (thousands of bits). Memory capacity and bandwidth decide whether a model even fits.",
      focus: ["vram"],
      code: {
        lang: "bash",
        title: "Query the GPU like a data-center operator",
        code: `$ nvidia-smi --query-gpu=name,memory.total,pcie.link.gen \\
    --format=csv
name, memory.total [MiB], pcie.link.gen.max
NVIDIA H100 80GB HBM3, 81559, 5
$ nvidia-smi topo -m       # how GPUs are wired together
        GPU0  GPU1
GPU0     X    NV18
GPU1   NV18    X`,
        note: "topo -m reveals NVLink vs PCIe — critical for multi-GPU training jobs.",
      },
    },
    {
      title: "The PCIe edge",
      caption:
        "Gold fingers at the bottom are the PCIe x16 link to the CPU plus power. That single connector is the whole contract between GPU and host.",
      focus: ["pcie"],
    },
  ],
};

/* ================================================================== *
 * CHAPTER 3 — NETWORKING
 * ================================================================== */

const torWorld: SceneObject[] = [
  floor("floor", [0, -0.15, 0], [6, 0.3, 6]),
  rack("rack", [0, 0, 0], "Rack"),
  sw("tor", [0, 5.2, 0], "ToR switch"),
  server("s1", [0, 4.2, 0]),
  server("s2", [0, 3.5, 0]),
  server("s3", [0, 2.8, 0]),
  cable("c1", [0, 4.6, 0.7]),
  cable("c2", [0, 3.9, 0.7]),
  cable("c3", [0, 3.2, 0.7]),
];

const tor: Lesson = {
  slug: "top-of-rack",
  title: "Top-of-rack networking",
  summary:
    "Every server plugs into one switch. That switch is the rack's front door.",
  chapter: "networking",
  tags: ["ToR", "uplink", "VLAN"],
  world: torWorld,
  steps: [
    {
      title: "One switch per rack",
      caption:
        "The ToR switch has 48×25/100GbE downlinks to servers and a few 400G uplinks to the spine. Oversubscription is the ratio of downlink to uplink bandwidth.",
      focus: ["tor"],
      callout: "48 down / 8 up = 6:1",
    },
    {
      title: "Patch every server",
      caption:
        "Each server's NIC (or its LOM) cables up to the ToR. Two links per server = LACP bonding for bandwidth and failover.",
      focus: ["c1", "c2", "c3", "s1", "s2", "s3"],
      code: {
        lang: "bash",
        title: "Bond two NICs on the server side",
        code: `# /etc/netplan/01-bond.yaml
network:
  version: 2
  bonds:
    bond0:
      interfaces: [eno1, eno2]
      parameters:
        mode: 802.3ad      # LACP
        lacp-rate: fast
      addresses: [10.0.0.11/24]`,
        note: "802.3ad (LACP) needs the switch ports in the same channel-group.",
      },
    },
    {
      title: "Tag the traffic",
      caption:
        "VLANs separate management, storage and tenant traffic on the same physical links. The uplink is a trunk carrying all of them.",
      focus: ["tor"],
    },
  ],
};

const fabricWorld: SceneObject[] = [
  floor("floor", [0, -0.15, 0], [9, 0.3, 6]),
  rack("rackA", [-2.6, 0, 0], "Rack A"),
  rack("rackB", [2.6, 0, 0], "Rack B"),
  sw("leafA", [-2.6, 5.2, 0], "Leaf A"),
  sw("leafB", [2.6, 5.2, 0], "Leaf B"),
  sw("spine1", [-1.4, 7, 0], "Spine 1"),
  sw("spine2", [1.4, 7, 0], "Spine 2"),
  cable("u1", [-2, 6, 0]),
  cable("u2", [2, 6, 0]),
];

const fabric: Lesson = {
  slug: "spine-leaf",
  title: "The spine-leaf fabric",
  summary:
    "Two tiers of switches give every rack equal-cost paths to every other rack.",
  chapter: "networking",
  tags: ["spine-leaf", "ECMP", "Clos"],
  world: fabricWorld,
  steps: [
    {
      title: "Leaves connect racks",
      caption:
        "Each rack's ToR is a leaf. Leaves only talk to spines — never to each other. This is a Clos fabric.",
      focus: ["leafA", "leafB", "rackA", "rackB"],
    },
    {
      title: "Spines connect leaves",
      caption:
        "Every leaf connects to every spine. Traffic takes the least-loaded path via ECMP, so any single link can fail without changing the topology.",
      focus: ["spine1", "spine2", "u1", "u2"],
      callout: "ECMP = equal-cost multipath",
      code: {
        lang: "text",
        title: "Why Clos beats a tree",
        code: `Traditional tree:  leaf → aggregation → core
  A core failure splits the network.

Clos / spine-leaf:
  leaf → spine (any) → leaf
  N spines = N independent paths, all active.
  bisection bandwidth stays flat as you scale.`,
        note: "This is the same math that lets a data center behave like one giant switch.",
      },
    },
  ],
};

/* ================================================================== *
 * CHAPTER 4 — FACILITIES
 * ================================================================== */

const powerWorld: SceneObject[] = [
  floor("floor", [0, -0.15, 0], [9, 0.3, 6]),
  rack("rackA", [-2.6, 0, 0], "Cold aisle"),
  rack("rackB", [0, 0, 0]),
  rack("rackC", [2.6, 0, 0], "Hot aisle"),
  pdu("pduA", [-3.3, 2.7, 0]),
  pdu("pduC", [3.3, 2.7, 0]),
  cooling("crac1", [0, 0, -2.4], "CRAC"),
  cooling("crac2", [0, 0, 2.4], "CRAC"),
];

const power: Lesson = {
  slug: "power-cooling",
  title: "Power & cooling",
  summary:
    "Two cords, two PDUs, hot/cold aisles — the boring stuff that keeps the silicon alive.",
  chapter: "facilities",
  tags: ["PDU", "CRAC", "PUE"],
  world: powerWorld,
  steps: [
    {
      title: "A/B power",
      caption:
        "Every server has two PSUs on two independent PDUs fed by two UPS/utility paths. Losing one path is a non-event.",
      focus: ["pduA", "pduC"],
    },
    {
      title: "Contain the air",
      caption:
        "Racks face cold aisles; their backs face hot aisles. CRAC units push cold air into the cold aisle and pull hot air from the hot aisle.",
      focus: ["rackA", "rackB", "rackC", "crac1", "crac2"],
      callout: "PUE = total / IT power",
      code: {
        lang: "text",
        title: "Power Usage Effectiveness",
        code: `PUE = facility energy / IT equipment energy

  ideal   = 1.0   (all power reaches the chips)
  typical = 1.2–1.6
  bad     = 2.0+   (half your power is cooling + loss)

Every 0.1 of PUE across a 10 MW hall ≈ 1 MW saved.`,
        note: "Cooling is why data centers are built in cold climates and near cheap power.",
      },
    },
  ],
};

/* ================================================================== *
 * CHAPTER 5 — PROVISIONING
 * ================================================================== */

const provWorld: SceneObject[] = [
  floor("floor", [0, -0.15, 0], [9, 0.3, 6]),
  server("node", [2.4, 0.4, 0], "New node"),
  rack("rack", [-2.4, 0, 0], "Existing rack"),
  sw("pxe", [0, 5, 0], "PXE / DHCP server"),
  cable("link", [1.2, 2, 0]),
];

const provisioning: Lesson = {
  slug: "bare-metal-provisioning",
  title: "Provisioning a node from nothing",
  summary:
    "A blank server has no OS. PXE + DHCP + TFTP + a config tool turn it into a cluster member in minutes.",
  chapter: "provisioning",
  tags: ["PXE", "DHCP", "cloud-init"],
  world: provWorld,
  steps: [
    {
      title: "The blank node",
      caption:
        "A freshly racked server has firmware but no disk image. Its only job on first boot is to ask the network what to do.",
      focus: ["node"],
    },
    {
      title: "PXE boot",
      caption:
        "The NIC's PXE ROM broadcasts a DHCP request. The DHCP server replies with a boot file (a kernel + initram) served over TFTP/HTTP.",
      focus: ["pxe", "link"],
      callout: "DHCP → option 67 → boot file",
      code: {
        lang: "text",
        title: "The handshake",
        code: `node  ──DHCP DISCOVER──▶  dhcp-server
node  ◀──DHCP OFFER (next-server, filename)──
node  ──DHCP REQUEST──▶
node  ◀──DHCP ACK──────
node  ──TFTP GET /pxelinux.0──▶  tftp-server
node  ──TFTP GET vmlinuz, initrd──▶
node  boots the installer kernel`,
        note: "next-server points at the TFTP host; filename is the bootloader.",
      },
    },
    {
      title: "Ignite the disk",
      caption:
        "The installer writes an image and runs cloud-init / Ignition to set hostname, users, and join the cluster — all from a tiny config blob.",
      focus: ["node"],
      code: {
        lang: "yaml",
        title: "cloud-init — the node's identity",
        code: `#cloud-config
hostname: gpu-node-042
users:
  - name: ops
    ssh_authorized_keys: [ "ssh-ed25519 AAAA..." ]
runcmd:
  - [ systemctl, enable, --now, kubelet ]
  - [ kubeadm, join, 10.0.0.1:6443, --token, abc... ]`,
        note: "The same file provisions 1 node or 10,000 — that is the whole point.",
      },
    },
    {
      title: "Declarative at scale",
      caption:
        "At scale you never log into a node. A controller reconciles desired state (Terraform, Ansible, Cluster API) and re-provisions anything that drifts.",
      focus: ["pxe", "rack", "node"],
      code: {
        lang: "hcl",
        title: "Terraform — racks as code",
        code: `resource "metal_node" "gpu" {
  count        = 8
  hostname     = "gpu-node-\${count.index}"
  image        = "ubuntu-24.04"
  rack_id      = module.rack_a.id
  provisioner  = "cloud-init"
  tags         = { pool = "training" }
}`,
        note: "Plan → apply → the fleet converges. Destroy and rebuild is routine.",
      },
    },
  ],
};

/* ================================================================== *
 * CHAPTER 6 — SCALE
 * ================================================================== */

const scaleWorld: SceneObject[] = [
  floor("floor", [0, -0.15, 0], [12, 0.3, 8]),
  region("region", [0, 1.5, 0], "Region"),
  rack("dc1", [-4, 0, -2], "DC 1"),
  rack("dc2", [0, 0, -2], "DC 2"),
  rack("dc3", [4, 0, -2], "DC 3"),
  user("users", [0, 0.4, 3], "Millions of users"),
  cable("backbone", [0, 0.6, 0.5]),
];

const scale: Lesson = {
  slug: "rack-to-region",
  title: "From one rack to a region",
  summary:
    "Racks → data centers → regions. The same primitives, repeated, add up to planetary scale.",
  chapter: "scale",
  tags: ["region", "AZ", "backbone"],
  world: scaleWorld,
  steps: [
    {
      title: "Racks make a data center",
      caption:
        "Hundreds of racks share power, cooling and a spine fabric inside one building — an availability zone.",
      focus: ["dc1", "dc2", "dc3"],
    },
    {
      title: "Data centers make a region",
      caption:
        "A region is several AZs wired by a low-latency backbone. Services replicate across AZs so one building burning down is survivable.",
      focus: ["region", "backbone"],
      callout: "region = many AZs",
    },
    {
      title: "Regions serve the world",
      caption:
        "Users hit the nearest region; anycast and DNS steer them there. The whole stack — rack, ToR, fabric, PDU — is the same, just copied a million times.",
      focus: ["users", "region", "dc1", "dc2", "dc3"],
      code: {
        lang: "text",
        title: "The recursion",
        code: `GPU die   →  GPU board  →  server
server    →  rack        →  data center (AZ)
AZ        →  region      →  planet

Each layer is the previous one, multiplied and networked.
Learn the bottom layer well and the top is just repetition.`,
        note: "That is the entire course in six lines.",
      },
    },
  ],
};

/* ================================================================== *
 * CHAPTER 2/5 — MORE HARDWARE & PROVISIONING LESSONS
 * ================================================================== */

const storageWorld: SceneObject[] = [
  floor("floor", [0, -0.15, 0], [9, 0.3, 6]),
  rack("rack", [-2.6, 0, 0], "Compute rack"),
  server("nvme", [-2.6, 3.2, 0], "Local NVMe"),
  sw("san", [0, 4.6, 0], "SAN / NAS head"),
  rack("jbod", [2.6, 0, 0], "Storage shelf"),
  server("shelf1", [2.6, 2.4, 0], "Disk shelf"),
  server("shelf2", [2.6, 3.1, 0], "Disk shelf"),
  cable("f1", [-1.3, 3.4, 0]),
  cable("f2", [1.3, 3.4, 0]),
];

const storage: Lesson = {
  slug: "storage-tiers",
  title: "Storage tiers",
  summary:
    "Local NVMe, shared SAN/NAS and object storage sit at very different price and latency points.",
  chapter: "hardware",
  tags: ["NVMe", "SAN", "object storage"],
  world: storageWorld,
  steps: [
    {
      title: "Local NVMe",
      caption:
        "The fastest tier lives inside the server on PCIe. Nanosecond-to-microsecond latency, but it dies with the node and is not shared.",
      focus: ["nvme", "rack"],
      callout: "fastest · not shared",
      code: {
        lang: "bash",
        title: "See local disks",
        code: `$ lsblk -d -o NAME,MODEL,SIZE,ROTA
NAME MODEL              SIZE ROTA
sda  SAMSUNG PM9A3 3.84T    0   # 0 = SSD (no moving parts)\nnvme0n1 WDC SN640       3.84T    0`,
        note: "ROTA=0 means flash; ROTA=1 means a spinning HDD.",
      },
    },
    {
      title: "Shared block / file",
      caption:
        "A SAN/NAS head presents LUNs or NFS shares to many servers over the fabric. Data survives any single node dying.",
      focus: ["san", "f1", "f2", "shelf1", "shelf2"],
      code: {
        lang: "bash",
        title: "Mount a shared volume",
        code: `$ sudo mount -t nfs 10.0.0.50:/export/data /mnt/data\n$ df -h /mnt/data\nFilesystem              Size  Used Avail Use% Mounted on\n10.0.0.50:/export/data   80T   12T   68T  15% /mnt/data`,
        note: "NFS = file, iSCSI = block. Same fabric, different contract.",
      },
    },
    {
      title: "Object storage",
      caption:
        "Object stores (S3-style) are HTTP-addressed, infinitely scalable and cheap — the default for backups, datasets and model checkpoints.",
      focus: ["jbod"],
      callout: "cheap · infinite · HTTP API",
      code: {
        lang: "bash",
        title: "Talk to object storage",
        code: `$ aws s3 cp ./model.bin s3://models/prod/model.bin\n$ aws s3 ls s3://models/prod/ --human-readable\n2024-01-01 12:00:00  14.2 GiB model.bin`,
        note: "You address objects by URL, not by mounting a filesystem.",
      },
    },
  ],
};

const virtWorld: SceneObject[] = [
  floor("floor", [0, -0.15, 0], [8, 0.3, 6]),
  server("host", [0, 0.4, 0], "Hypervisor host"),
  server("vm1", [-1.6, 1.6, 0], "VM 1"),
  server("vm2", [0, 1.6, 0], "VM 2"),
  server("vm3", [1.6, 1.6, 0], "VM 3"),
  cable("h1", [-0.8, 1, 0]),
  cable("h2", [0.8, 1, 0]),
];

const virtualization: Lesson = {
  slug: "hypervisors",
  title: "Hypervisors & virtual machines",
  summary:
    "A hypervisor carves one physical server into many isolated VMs, each with its own kernel.",
  chapter: "provisioning",
  tags: ["hypervisor", "VM", "KVM"],
  world: virtWorld,
  steps: [
    {
      title: "The bare host",
      caption:
        "The physical server runs a hypervisor (KVM, ESXi, Hyper-V) — a thin layer that owns the hardware and hands out virtual slices.",
      focus: ["host"],
    },
    {
      title: "Virtual machines",
      caption:
        "Each VM gets virtual CPU, RAM and disks and runs its own guest kernel. Strong isolation, but each VM carries a full OS.",
      focus: ["vm1", "vm2", "vm3", "h1", "h2"],
      callout: "isolation via hardware virtualization",
      code: {
        lang: "bash",
        title: "Boot a VM with KVM",
        code: `$ virt-install --name gpu-vm \\\n    --vcpus 8 --memory 32768 \\\n    --disk size=200 --os-variant ubuntu22.04 \\\n    --network bridge=br0 --graphics none \\\n    --location ./ubuntu.iso`,
        note: "KVM is just Linux + QEMU; the hypervisor is a kernel module.",
      },
    },
    {
      title: "VM vs container",
      caption:
        "Containers share the host kernel and only isolate processes — lighter and denser, but with a smaller trust boundary than VMs.",
      focus: ["vm1", "vm2", "vm3"],
    },
  ],
};

const k8sWorld: SceneObject[] = [
  floor("floor", [0, -0.15, 0], [10, 0.3, 6]),
  rack("rackA", [-3, 0, 0], "Node A"),
  rack("rackB", [0, 0, 0], "Node B"),
  rack("rackC", [3, 0, 0], "Node C"),
  sw("cp", [0, 6, 0], "Control plane"),
  server("p1", [-3, 2.6, 0], "kubelet"),
  server("p2", [0, 2.6, 0], "kubelet"),
  server("p3", [3, 2.6, 0], "kubelet"),
  cable("k1", [-1.5, 4, 0]),
  cable("k2", [1.5, 4, 0]),
];

const kubernetes: Lesson = {
  slug: "kubernetes-node",
  title: "From node to cluster",
  summary:
    "Kubernetes turns a set of provisioned nodes into one declarative compute pool.",
  chapter: "provisioning",
  tags: ["kubernetes", "kubelet", "scheduler"],
  world: k8sWorld,
  steps: [
    {
      title: "Join the nodes",
      caption:
        "Each provisioned node runs kubelet + a container runtime. `kubeadm join` wires it to the control plane over mTLS.",
      focus: ["p1", "p2", "p3", "rackA", "rackB", "rackC"],
      code: {
        lang: "bash",
        title: "Join a node",
        code: `$ kubeadm join 10.0.0.1:6443 \\\n    --token abcdef.0123456789abcdef \\\n    --discovery-token-ca-cert-hash sha256:...\n\n$ kubectl get nodes\nNAME        STATUS   ROLES           AGE\ngpu-node-1  Ready    <none>          30s`,
        note: "The token is short-lived; the CA hash pins the control plane identity.",
      },
    },
    {
      title: "The control plane",
      caption:
        "API server, scheduler and controller-manager reconcile desired state. You declare pods; controllers make reality match.",
      focus: ["cp", "k1", "k2"],
      callout: "declarative reconciliation loop",
    },
    {
      title: "Schedule a GPU pod",
      caption:
        "The scheduler bins-packs pods onto nodes by CPU/RAM/GPU requests. A device plugin advertises each GPU as a schedulable resource.",
      focus: ["p1", "p2", "p3"],
      code: {
        lang: "yaml",
        title: "Request a GPU",
        code: `resources:\n  limits:\n    nvidia.com/gpu: 1   # requests one whole GPU\nnodeSelector:\n  accelerator: nvidia`,
        note: "nvidia.com/gpu is an extended resource from the device plugin.",
      },
    },
  ],
};

const gpuClusterWorld: SceneObject[] = [
  floor("floor", [0, -0.15, 0], [8, 0.3, 6]),
  server("node", [0, 0.4, 0], "GPU node"),
  gpu("g0", [-1.2, 1.4, 0], "GPU 0"),
  gpu("g1", [0, 1.4, 0], "GPU 1"),
  gpu("g2", [1.2, 1.4, 0], "GPU 2"),
  gpu("g3", [2.4, 1.4, 0], "GPU 3"),
  sw("nvswitch", [0.6, 2.6, 0], "NVSwitch fabric"),
];

const gpuCluster: Lesson = {
  slug: "gpu-cluster",
  title: "Multi-GPU & NVLink",
  summary:
    "GPUs talk to each other over NVLink/NVSwitch so a model too big for one card still fits.",
  chapter: "hardware",
  tags: ["NVLink", "NVSwitch", "tensor parallel"],
  world: gpuClusterWorld,
  steps: [
    {
      title: "Many GPUs, one node",
      caption:
        "A node packs 4–8 GPUs. Each is a separate board on the PCIe/NVLink fabric.",
      focus: ["g0", "g1", "g2", "g3", "node"],
    },
    {
      title: "NVLink fabric",
      caption:
        "NVSwitch cross-connects all GPUs at ~900 GB/s — far faster than PCIe — so tensors can be split across cards with little penalty.",
      focus: ["nvswitch"],
      callout: "NVLink ≫ PCIe",
      code: {
        lang: "bash",
        title: "Inspect the fabric",
        code: `$ nvidia-smi topo -m\n        GPU0  GPU1  GPU2  GPU3\nGPU0     X   NV18  NV18  NV18\nGPU1   NV18    X   NV18  NV18   # NV18 = 18 NVLinks\n$ nvidia-smi nvlink -s\nGPU 0: Link 0: 25.78 GB/s`,
        note: "NV18 means 18 bonded NVLinks between two GPUs.",
      },
    },
    {
      title: "Split the model",
      caption:
        "Tensor/pipeline parallelism shards layers across GPUs; the fabric moves activations between them every step.",
      focus: ["g0", "g1", "g2", "g3"],
      code: {
        lang: "python",
        title: "Shard across GPUs",
        code: `import torch, torch.distributed as dist\ndist.init_process_group("nccl")      # GPU-to-GPU collectives\nrank = dist.get_rank()\nmodel = build_layer(rank)          # this rank owns a slice\n# forward: activations flow rank -> rank over NVLink`,
        note: "NCCL is the CUDA collective library that rides NVLink/InfiniBand.",
      },
    },
  ],
};

const cooling2World: SceneObject[] = [
  floor("floor", [0, -0.15, 0], [9, 0.3, 6]),
  rack("rackA", [-2.6, 0, 0], "Air-cooled"),
  rack("rackB", [2.6, 0, 0], "Liquid-cooled"),
  cooling("crac", [-2.6, 0, -2.4], "CRAC (air)"),
  cooling("manifold", [2.6, 0, -2.4], "Coolant manifold"),
  server("gpuAir", [-2.6, 2.8, 0], "GPU (air)"),
  server("gpuLiq", [2.6, 2.8, 0], "GPU (liquid)"),
];

const liquidCooling: Lesson = {
  slug: "liquid-cooling",
  title: "Air vs liquid cooling",
  summary:
    "A 4U GPU node can pull 6–10 kW — beyond what air can carry, so the industry moved to liquid.",
  chapter: "facilities",
  tags: ["direct-to-chip", "warm water", "TDP"],
  world: cooling2World,
  steps: [
    {
      title: "The air limit",
      caption:
        "Air cooling tops out around 15–20 kW per rack. Above that, fans cannot move enough heat and chips throttle.",
      focus: ["rackA", "gpuAir", "crac"],
      callout: "~15–20 kW/rack air limit",
    },
    {
      title: "Direct-to-chip liquid",
      caption:
        "Cold plates bolt onto each GPU/CPU and circulate warm water (30–45 °C) to a rear manifold — 50–100 kW per rack is routine.",
      focus: ["rackB", "gpuLiq", "manifold"],
      code: {
        lang: "text",
        title: "Why warm water is enough",
        code: `Heat moved = flow × specific_heat × ΔT\n\nWater carries ~3,500× more heat than air per volume.\nSo even 40 °C water removes megawatts — no chillers needed,\nwhich is why liquid DCs cut PUE toward 1.1.`,
        note: "Warm-water cooling also frees you from siting near a cold climate.",
      },
    },
  ],
};

const observWorld: SceneObject[] = [
  floor("floor", [0, -0.15, 0], [10, 0.3, 6]),
  rack("rackA", [-3, 0, 0], "Node"),
  rack("rackB", [0, 0, 0], "Node"),
  rack("rackC", [3, 0, 0], "Node"),
  server("app", [-3, 2.6, 0], "app"),
  sw("collector", [0, 5.4, 0], "Collector / TSDB"),
  sw("dash", [0, 3.2, 0], "Dashboards + alerts"),
  cable("m1", [-1.5, 4, 0]),
  cable("m2", [1.5, 4, 0]),
];

const observability: Lesson = {
  slug: "observability",
  title: "Observability: metrics, logs, traces",
  summary:
    "You cannot operate what you cannot see. Three signals — metrics, logs, traces — feed one pipeline.",
  chapter: "scale",
  tags: ["metrics", "logs", "traces"],
  world: observWorld,
  steps: [
    {
      title: "Emit from every node",
      caption:
        "Each node runs an agent that scrapes metrics, tails logs and traces requests. Data is pushed to a central collector.",
      focus: ["app", "rackA", "rackB", "rackC", "m1", "m2"],
    },
    {
      title: "Collect & store",
      caption:
        "A time-series database keeps metrics cheaply; logs go to a search index; traces to a columnar store. Retention is tiered by cost.",
      focus: ["collector"],
      callout: "metrics · logs · traces",
      code: {
        lang: "yaml",
        title: "Scrape config (Prometheus-style)",
        code: `scrape_configs:\n  - job_name: nodes\n    static_configs:\n      - targets: ["node1:9100", "node2:9100"]\n\n# node_exporter exposes CPU, RAM, disk, thermal metrics\n# on :9100/metrics`,
        note: "node_exporter is the de-facto hardware telemetry agent.",
      },
    },
    {
      title: "Alert & dashboard",
      caption:
        "Rules turn raw series into alerts (GPU temp > 85 °C, disk > 90%). Dashboards give operators one pane of glass.",
      focus: ["dash"],
      code: {
        lang: "text",
        title: "A useful alert rule",
        code: `alert: GpuTooHot\nexpr: nvidia_gpu_temperature_celsius > 85\nfor: 2m\nlabels: { severity: page }\nannotations:\n  summary: "GPU {{ $labels.gpu }} over 85C"`,
        note: "for: 2m avoids flapping on a single spike.",
      },
    },
  ],
};

/* ================================================================== *
 * EXTRA LESSONS — new 3D structures
 * ================================================================== */

const bladeWorld: SceneObject[] = [
  floor("floor", [0, -0.15, 0], [7, 0.3, 6]),
  rack("chassis", [0, 0, 0], "Blade chassis (7U)"),
  blade("b1", [0, 4.4, 0], "Blade 1"),
  blade("b2", [0, 3.9, 0], "Blade 2"),
  blade("b3", [0, 3.4, 0], "Blade 3"),
  blade("b4", [0, 2.9, 0], "Blade 4"),
  sw("backplane", [0, 1.9, 0], "Shared backplane"),
  pdu("pwr", [0.62, 2.8, 0]),
];

const bladeChassis: Lesson = {
  slug: "blade-chassis",
  title: "Blade chassis",
  summary:
    "A blade enclosure shares power, cooling and a backplane across many thin servers.",
  chapter: "hardware",
  tags: ["blade", "backplane", "density"],
  world: bladeWorld,
  steps: [
    {
      title: "The enclosure",
      caption:
        "A 7U chassis holds up to 16 blades and provides shared power supplies, fans and network modules — far denser than rack servers.",
      focus: ["chassis", "floor"],
      callout: "16 blades in 7U",
    },
    {
      title: "Slide in blades",
      caption:
        "Each blade is a full server on a thin board. They connect to the mid/backplane for power and fabric — no individual cables.",
      focus: ["b1", "b2", "b3", "b4"],
    },
    {
      title: "Shared backplane",
      caption:
        "A passive backplane carries power and high-speed serial links to every slot; shared switch modules give each blade uplinks.",
      focus: ["backplane", "pwr"],
      code: {
        lang: "text",
        title: "Why blades win on density",
        code: `Rack servers: 10× 2U = 20U for 10 nodes, 10× cables each\nBlade chassis: 7U for up to 16 nodes, ONE shared fabric\n\nTrade-off: vendor lock-in + a single chassis is a\nshared failure domain (mitigate with N+1 power/fans).`,
        note: "Blades trade some flexibility for a big density and cabling win.",
      },
    },
  ],
};

const edgeWorld: SceneObject[] = [
  floor("floor", [0, -0.15, 0], [10, 0.3, 6]),
  user("isp", [-3.6, 0.6, 0], "Internet / ISP"),
  router("core", [-2.2, 1.2, 0], "Core router"),
  firewall("fw", [-0.8, 1.2, 0], "Firewall"),
  lb("lb", [0.6, 1.2, 0], "Load balancer"),
  server("web1", [2.2, 0.6, -1], "Web 1"),
  server("web2", [2.2, 0.6, 1], "Web 2"),
  cable("e1", [-2.9, 1, 0]),
  cable("e2", [-1.5, 1, 0]),
  cable("e3", [-0.1, 1, 0]),
];

const edge: Lesson = {
  slug: "network-edge",
  title: "The network edge",
  summary:
    "Traffic enters through router → firewall → load balancer → web tier.",
  chapter: "networking",
  tags: ["edge", "BGP", "TLS termination"],
  world: edgeWorld,
  steps: [
    {
      title: "The core router",
      caption:
        "BGP sessions advertise your prefixes to the world; the router forwards packets between your DC and upstream ISPs.",
      focus: ["core", "isp", "e1"],
    },
    {
      title: "Firewall",
      caption:
        "A stateful firewall permits only allowed flows (443 in, established return) and drops the rest at line rate.",
      focus: ["fw", "e2"],
      callout: "default-deny ingress",
      code: {
        lang: "bash",
        title: "nftables default-deny",
        code: `nft add rule inet filter input tcp dport 443 accept\nnft add rule inet filter input ct state established,related accept\nnft add chain inet filter input '{ policy drop; }'`,
        note: "Default-deny + explicit allows is the safe baseline.",
      },
    },
    {
      title: "Load balancer",
      caption:
        "The LB terminates TLS and spreads requests over healthy web nodes, doing health checks and draining.",
      focus: ["lb", "web1", "web2", "e3"],
    },
  ],
};

const powerChainWorld: SceneObject[] = [
  floor("floor", [0, -0.15, 0], [12, 0.3, 6]),
  generator("gen", [-4.4, 0, 0], "Diesel generator"),
  ups("ups", [-2.2, 0, 0], "UPS"),
  pdu("pdu", [0, 2.7, 0]),
  rack("rack", [2.4, 0, 0], "Rack"),
  server("srv", [2.4, 2.6, 0], "Server"),
  cable("p1", [-3.3, 1, 0]),
  cable("p2", [-1.1, 1, 0]),
];

const powerChain: Lesson = {
  slug: "power-chain",
  title: "The backup power chain",
  summary:
    "Utility → UPS → PDU → PSU. The UPS bridges the gap until the generator starts.",
  chapter: "facilities",
  tags: ["UPS", "generator", "transfer switch"],
  world: powerChainWorld,
  steps: [
    {
      title: "Utility feed",
      caption:
        "Normal power comes from the grid at medium voltage, stepped down by transformers inside the facility.",
      focus: ["gen"],
    },
    {
      title: "UPS bridges the gap",
      caption:
        "When utility fails, batteries in the UPS carry the load instantly (milliseconds) while the generator spins up.",
      focus: ["ups", "p1", "p2"],
      callout: "milliseconds, no interruption",
      code: {
        lang: "text",
        title: "The hand-off timeline",
        code: `t=0ms     utility lost → UPS battery carries load\nt≈2s      generator reaches speed + voltage\nt≈10s     automatic transfer switch (ATS) → generator\n...       generator runs until utility returns\nt=return  ATS transfers back, UPS recharges`,
        note: "UPS covers the 10s gap; the generator covers the outage.",
      },
    },
    {
      title: "PDU to the rack",
      caption:
        "From the UPS room, PDUs distribute conditioned power to each rack's dual-corded servers.",
      focus: ["pdu", "rack", "srv"],
    },
  ],
};

const cpuWorld: SceneObject[] = [
  floor("floor", [0, -0.15, 0], [7, 0.3, 6]),
  server("board", [0, 0.3, 0], "Motherboard"),
  cpu("cpu0", [-0.9, 1, 0], "CPU 0"),
  cpu("cpu1", [0.9, 1, 0], "CPU 1"),
  ram("d0", [-0.9, 1, -1.2], "DIMM"),
  ram("d1", [-0.3, 1, -1.2], "DIMM"),
  ram("d2", [0.3, 1, -1.2], "DIMM"),
  ram("d3", [0.9, 1, -1.2], "DIMM"),
];

const cpuLesson: Lesson = {
  slug: "cpu-memory",
  title: "The CPU & memory subsystem",
  summary:
    "Sockets, memory channels and the cache hierarchy decide how fast a server really is.",
  chapter: "hardware",
  tags: ["socket", "DIMM channels", "cache"],
  world: cpuWorld,
  steps: [
    {
      title: "Sockets",
      caption:
        "Dual-socket boards put two CPUs on one board, wired by a high-speed interconnect (UPI/Infinity Fabric).",
      focus: ["cpu0", "cpu1", "board"],
    },
    {
      title: "Memory channels",
      caption:
        "Each CPU has 8–12 memory channels; one DIMM per channel is the speed sweet spot. Populate them in balanced banks.",
      focus: ["d0", "d1", "d2", "d3"],
      callout: "balance channels for bandwidth",
      code: {
        lang: "bash",
        title: "Check channel population",
        code: `$ sudo dmidecode -t memory | grep -E 'Locator|Speed|Size' \\\n  | paste - - -\nA1  DIMM  4800 MT/s  64 GB\nB1  DIMM  4800 MT/s  64 GB   # balanced = full bandwidth`,
        note: "One DIMM per channel, matched, gives peak bandwidth.",
      },
    },
    {
      title: "Cache hierarchy",
      caption:
        "L1/L2 per core, L3 shared across the die. NUMA means a core's local memory is faster than remote memory on the other socket.",
      focus: ["cpu0", "cpu1"],
      code: {
        lang: "bash",
        title: "See NUMA topology",
        code: `$ numactl --hardware\navailable: 2 nodes (0-1)\nnode 0 size: 128 GB\nnode 1 size: 128 GB\n# pin work to the node that owns its memory for best latency`,
        note: "NUMA pinning is a common HPC/DB tuning step.",
      },
    },
  ],
};

const chillerWorld: SceneObject[] = [
  floor("floor", [0, -0.15, 0], [11, 0.3, 7]),
  chiller("chiller", [-3.4, 0, 0], "Chiller plant"),
  cooling("crac", [0, 0, 0], "CRAC"),
  rack("rackA", [3, 0, -1.6], "Rack A"),
  rack("rackB", [3, 0, 1.6], "Rack B"),
  cable("w1", [-1.7, 1, 0]),
];

const chillerLesson: Lesson = {
  slug: "cooling-plant",
  title: "The cooling plant",
  summary:
    "Chillers make cold water; CRACs push it through the hot aisle; the loop rejects heat outside.",
  chapter: "facilities",
  tags: ["chiller", "loop", "heat rejection"],
  world: chillerWorld,
  steps: [
    {
      title: "Chiller",
      caption:
        "The chiller removes heat from the chilled-water loop and rejects it outside via cooling towers or dry coolers.",
      focus: ["chiller"],
    },
    {
      title: "CRAC distribution",
      caption:
        "CRAC/CRAH units blow cold air into the cold aisle; server fans pull it through and exhaust into the hot aisle.",
      focus: ["crac", "rackA", "rackB", "w1"],
      callout: "closed-loop water + air",
      code: {
        lang: "text",
        title: "The heat path",
        code: `chip → server exhaust (hot air)\n     → CRAC coil (air→water heat swap)\n     → chilled-water loop → chiller\n     → cooling tower → outside air\n\nFree cooling: when outside air is cold enough,\nchillers can be bypassed → big PUE win.`,
        note: "Free cooling is why cold-climate DCs are cheap to run.",
      },
    },
    {
      title: "Redundancy",
      caption:
        "N+1 chillers and dual water loops mean a pump or chiller can fail with no thermal event.",
      focus: ["chiller", "crac"],
    },
  ],
};

const tapeWorld: SceneObject[] = [
  floor("floor", [0, -0.15, 0], [8, 0.3, 6]),
  storageUnit("disk", [-2.2, 0.4, 0], "Disk tier"),
  tape("lib", [0.4, 0.4, 0], "Tape library"),
  server("backup", [2.6, 0.4, 0], "Backup server"),
  cable("t1", [-0.9, 1, 0]),
  cable("t2", [1.6, 1, 0]),
];

const tapeLesson: Lesson = {
  slug: "tape-archive",
  title: "Tape & archival",
  summary:
    "Tape is still the cheapest cold tier: huge capacity, 30-year life, air-gapped.",
  chapter: "hardware",
  tags: ["LTO", "cold tier", "air gap"],
  world: tapeWorld,
  steps: [
    {
      title: "The tiers",
      caption:
        "Hot data on disk/flash, warm on cheaper disk, cold on tape. Cost per GB drops ~10× from flash to tape.",
      focus: ["disk", "backup"],
    },
    {
      title: "The library",
      caption:
        "A tape library auto-mounts LTO cartridges via a robot; each LTO-9 holds 18 TB (45 TB compressed).",
      focus: ["lib", "t1", "t2"],
      callout: "LTO-9 = 18 TB/cart",
      code: {
        lang: "bash",
        title: "Write an archive",
        code: `$ mt -f /dev/st0 rewind\n$ tar -cf /dev/st0 /data      # stream to tape\n$ mt -f /dev/st0 eject`,
        note: "Tape is sequential — great for write-once archives, poor for random access.",
      },
    },
    {
      title: "Air gap",
      caption:
        "Offline cartridges are immune to ransomware — the ultimate last-resort backup.",
      focus: ["lib"],
    },
  ],
};

/* ================================================================== *
 * COURSE
 * ================================================================== */

export const course: Course = {
  title: "Built to Scale",
  tagline:
    "An interactive 3D course on data centers, racks, GPU boards and server provisioning — one animated diagram at a time.",
  chapters: [
    {
      id: "foundations",
      title: "Foundations",
      tone: "ink",
      blurb: "What a rack actually is, in rack-units.",
    },
    {
      id: "hardware",
      title: "Hardware",
      tone: "amber",
      blurb: "Boards, CPUs, GPUs and the PCIe contract.",
    },
    {
      id: "networking",
      title: "Networking",
      tone: "blue",
      blurb: "ToR, spine-leaf and the Clos fabric.",
    },
    {
      id: "facilities",
      title: "Facilities",
      tone: "red",
      blurb: "Power, cooling and PUE — keeping silicon alive.",
    },
    {
      id: "provisioning",
      title: "Provisioning",
      tone: "green",
      blurb: "PXE, DHCP, cloud-init — from blank node to cluster.",
    },
    {
      id: "scale",
      title: "Scale",
      tone: "violet",
      blurb: "Racks → data centers → regions → planet.",
    },
  ],
  lessons: [
    anatomy,
    board,
    gpuBoard,
    gpuCluster,
    storage,
    tor,
    fabric,
    power,
    liquidCooling,
    provisioning,
    virtualization,
    kubernetes,
    observability,
    bladeChassis,
    edge,
    powerChain,
    cpuLesson,
    chillerLesson,
    tapeLesson,
    scale,
  ],
};

export const lessonsBySlug = Object.fromEntries(
  course.lessons.map((l) => [l.slug, l])
);

export function getLesson(slug: string): Lesson | undefined {
  return lessonsBySlug[slug];
}

export function chapterOf(chapterId: string) {
  return course.chapters.find((c) => c.id === chapterId);
}

/** Flattened lessons that belong to a chapter, in course order. */
export function lessonsInChapter(chapterId: string): Lesson[] {
  return course.lessons.filter((l) => l.chapter === chapterId);
}

export type { Lesson, Step, SceneObject };
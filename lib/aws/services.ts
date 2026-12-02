import type { CodeSample } from "@/lib/lessons/types";

export interface AwsOption {
  name: string;
  effect: string;
}

export interface AwsStep {
  title: string;
  detail: string;
}

export interface AwsService {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  summary: string;
  /** simple left-to-right flow diagram */
  flow: { nodes: string[]; note?: string };
  /** how it works under the hood */
  internal: string[];
  /** step-by-step usage / configuration */
  steps: AwsStep[];
  /** key configuration options and what each does */
  options: AwsOption[];
  code?: CodeSample;
}

export interface AwsCategory {
  id: string;
  title: string;
  tone: "green" | "violet" | "orange" | "mint" | "blue" | "red" | "amber" | "ink";
  blurb: string;
}

export const awsCategories: AwsCategory[] = [
  { id: "compute", title: "Compute", tone: "orange", blurb: "Servers, containers and functions." },
  { id: "storage", title: "Storage", tone: "green", blurb: "Object, block and file." },
  { id: "database", title: "Database", tone: "violet", blurb: "Relational, key-value and cache." },
  { id: "network", title: "Networking & CDN", tone: "blue", blurb: "VPC, DNS, load balancing, edge." },
  { id: "security", title: "Security & Identity", tone: "red", blurb: "IAM, keys, secrets, WAF." },
  { id: "integration", title: "Integration", tone: "mint", blurb: "Queues, events and workflows." },
  { id: "analytics", title: "Analytics", tone: "amber", blurb: "Streaming, query and ETL." },
  { id: "ml", title: "Machine Learning", tone: "violet", blurb: "Train, tune and serve models." },
  { id: "management", title: "Management & Governance", tone: "ink", blurb: "Observe, audit and provision." },
  { id: "migration", title: "Migration & Transfer", tone: "green", blurb: "Move data in and out." },
];

export const awsServices: AwsService[] = [
  /* ---------------------------- COMPUTE ---------------------------- */
  {
    slug: "ec2",
    name: "Amazon EC2",
    category: "compute",
    tagline: "Virtual servers you rent by the second.",
    summary:
      "Elastic Compute Cloud gives you resizable virtual machines in a chosen instance type, VPC and AZ, booted from an AMI.",
    flow: { nodes: ["AMI", "Instance type", "VPC subnet", "Security group", "Running VM"], note: "AMI + type + network = one instance" },
    internal: [
      "EC2 runs on a fleet of physical hosts in each AZ; the Nitro hypervisor gives each guest near-bare-metal CPU/network with hardware-enforced isolation.",
      "Your instance boots from an AMI (a snapshot-backed disk image) onto EBS or instance-store volumes.",
      "A per-instance Nitro card handles networking, storage and the security boundary, so the guest never touches the host.",
    ],
    steps: [
      { title: "Choose an AMI", detail: "Pick the OS + preinstalled software baseline (Amazon Linux, Ubuntu, Windows)." },
      { title: "Pick an instance type", detail: "Family sets the CPU/RAM ratio (t = burstable, m = general, c = compute, r = memory, g/p = GPU)." },
      { title: "Attach networking", detail: "Place it in a subnet, assign a security group, optionally a public IP." },
      { title: "Add storage", detail: "Root EBS volume plus any extra data disks; choose gp3/io2 for IOPS." },
      { title: "Launch & connect", detail: "Boot, then SSH/SSM into it; register it behind a load balancer if serving traffic." },
    ],
    options: [
      { name: "Instance family (t/m/c/r/g)", effect: "Sets the CPU:memory balance and whether it is burstable, general, compute, memory or GPU-optimized." },
      { name: "Tenancy (shared/dedicated)", effect: "Shared runs on multi-tenant hardware (cheapest); dedicated pins it to hardware you alone use." },
      { name: "Placement group (cluster/spread)", effect: "Cluster packs instances close for low latency; spread puts each on different hardware for resilience." },
      { name: "Shutdown behavior", effect: "Stop keeps the EBS volume; terminate deletes the root volume — choose per how disposable the node is." },
    ],
    code: {
      lang: "bash",
      title: "Launch and inspect",
      code: `aws ec2 run-instances \\\\\\n  --image-id ami-0abcdef1234567890 \\\\\\n  --instance-type m7g.large \\\\\\n  --key-name my-key --security-group-ids sg-0123 \\\\\\n  --subnet-id subnet-0123 --count 1\\n\\naws ec2 describe-instances --instance-ids i-0123`,
      note: "m7g = Graviton (ARM) general purpose — ~20% better price/perf for many workloads.",
    },
  },
  {
    slug: "lambda",
    name: "AWS Lambda",
    category: "compute",
    tagline: "Run code without managing servers.",
    summary:
      "Event-driven functions that scale from zero to thousands of concurrent executions, billed per request and per GB-second.",
    flow: { nodes: ["Event (S3/API/queue)", "Function", "Firecracker microVM", "Result"], note: "no servers to patch" },
    internal: [
      "Each invocation runs in a Firecracker microVM — a minimal VM with its own kernel, booted in ~125 ms.",
      "The platform keeps a warm pool of execution environments; a cold start happens only when the pool for that version is empty.",
      "Concurrency is the unit of scale: each in-flight request needs one execution environment, capped per region.",
    ],
    steps: [
      { title: "Author the handler", detail: "Export a function that takes an event and returns a response." },
      { title: "Set memory + timeout", detail: "Memory (128–10240 MB) scales CPU proportionally; timeout caps runaway runs." },
      { title: "Add a trigger", detail: "API Gateway, S3 event, SQS, EventBridge schedule, etc." },
      { title: "Grant an execution role", detail: "An IAM role defines what the function may call (least privilege)." },
    ],
    options: [
      { name: "Memory (MB)", effect: "Also sets CPU share — more memory means a faster function and lower duration, often cheaper overall." },
      { name: "Reserved vs provisioned concurrency", effect: "Reserved caps/sets a floor; provisioned pre-warms N environments to eliminate cold starts." },
      { name: "Runtime (Node/Python/Go/…)", effect: "The language runtime; custom runtimes and containers are supported via the Runtime API." },
      { name: "Ephemeral storage (/tmp)", effect: "512 MB–10 GB scratch space for the invocation, discarded when the environment is recycled." },
    ],
    code: {
      lang: "python",
      title: "A minimal handler",
      code: `def handler(event, context):\\n    return {\\n        "statusCode": 200,\\n        "body": f"hello {event.get('name','world')}",\\n    }`,
      note: "Deploy with `aws lambda create-function` or `sam deploy`.",
    },
  },
  {
    slug: "ecs",
    name: "Amazon ECS",
    category: "compute",
    tagline: "Containers without the cluster plumbing.",
    summary:
      "Elastic Container Service runs Docker containers on EC2 launch types or serverless Fargate, orchestrated by task definitions and services.",
    flow: { nodes: ["Image (ECR)", "Task definition", "Service", "Tasks on Fargate/EC2"], note: "desired count = running tasks" },
    internal: [
      "A task definition is a blueprint (image, CPU/RAM, ports, env). A service keeps N tasks running and reschedules failures.",
      "On Fargate, AWS provisions the ENI and microVM per task; on EC2 you manage a cluster of container instances.",
      "ECS integrates with ALBs for routing and Auto Scaling for task count.",
    ],
    steps: [
      { title: "Push an image to ECR", detail: "Build and tag your container, then push to a private registry." },
      { title: "Write a task definition", detail: "Declare image, resources, port mappings and environment." },
      { title: "Create a service", detail: "Set desired count and (optionally) an ALB target group." },
      { title: "Scale", detail: "Auto Scaling adjusts task count on CPU/memory or custom metrics." },
    ],
    options: [
      { name: "Launch type (Fargate/EC2)", effect: "Fargate is serverless per-task; EC2 gives you control and lower cost at high steady scale." },
      { name: "Capacity provider", effect: "Favors Fargate, spot, or your EC2 ASG when placing tasks." },
      { name: "Task CPU/RAM", effect: "The resource envelope per task; must fit the launch type's limits." },
      { name: "Load balancer type", effect: "ALB for HTTP path routing, NLB for raw TCP/UDP throughput." },
    ],
    code: {
      lang: "bash",
      title: "One-shot run",
      code: `aws ecs run-task \\\\\\n  --cluster prod \\\\\\n  --launch-type FARGATE \\\\\\n  --task-definition my-app:7 \\\\\\n  --network-configuration 'awsvpcConfiguration={subnets=[subnet-1],securityGroups=[sg-1]}'`,
      note: "For long-running services use create-service instead of run-task.",
    },
  },
  {
    slug: "eks",
    name: "Amazon EKS",
    category: "compute",
    tagline: "Managed Kubernetes control plane.",
    summary:
      "Elastic Kubernetes Service runs the Kubernetes control plane for you; you provide (or let EKS manage) the worker nodes.",
    flow: { nodes: ["kubectl", "EKS API server (managed)", "etcd (managed)", "Worker nodes"], note: "you run pods, AWS runs the plane" },
    internal: [
      "AWS operates three control-plane instances across AZs with a managed etcd; you never patch the API server.",
      "Nodes are plain EC2 (managed node groups) or Fargate pods; the kubelet registers them with the API.",
      "IAM roles map to Kubernetes RBAC via aws-auth / access entries, so cloud and cluster auth unify.",
    ],
    steps: [
      { title: "Create the cluster", detail: "Pick Kubernetes version, VPC and IAM role." },
      { title: "Add node capacity", detail: "Managed node group (EC2) or Fargate profile." },
      { title: "Connect kubectl", detail: "`aws eks update-kubeconfig` writes the context." },
      { title: "Deploy workloads", detail: "Apply manifests or Helm charts; add the AWS LB controller for ingress." },
    ],
    options: [
      { name: "Node capacity type", effect: "Managed node groups (EC2, you choose type) vs Fargate (per-pod serverless)." },
      { name: "VPC CNI vs alternatives", effect: "The default CNI gives pods native VPC IPs; Calico/Cilium add network policy." },
      { name: "Access mode (API/access entries)", effect: "How IAM principals map to cluster roles — the modern approach is access entries." },
      { name: "Add-ons", effect: "VPC CNI, CoreDNS, kube-proxy, EBS/EFS CSI drivers, LB controller." },
    ],
    code: {
      lang: "bash",
      title: "Wire up kubectl",
      code: `aws eks update-kubeconfig --region us-east-1 --name prod\\nkubectl get nodes\\nkubectl apply -f deployment.yaml`,
      note: "The aws-auth / access entry is what lets your IAM identity call the API.",
    },
  },

  /* ---------------------------- STORAGE ---------------------------- */
  {
    slug: "s3",
    name: "Amazon S3",
    category: "storage",
    tagline: "Object storage for (effectively) unlimited data.",
    summary:
      "A flat namespace of buckets and objects with 11 nines of durability, accessed over HTTPS and tiered by lifecycle rules.",
    flow: { nodes: ["Client (SDK/CLI)", "Bucket", "Object key", "Storage class"], note: "PUT/GET by URL" },
    internal: [
      "Objects are replicated across ≥3 AZs synchronously; the key space is partitioned and cached at edge locations for GETs.",
      "Storage classes (Standard, IA, Glacier) trade retrieval latency/cost; lifecycle rules move objects automatically.",
      "Strong read-after-write consistency is now default for all operations.",
    ],
    steps: [
      { title: "Create a bucket", detail: "Globally unique name, region, block-public-access on by default." },
      { title: "Upload objects", detail: "Put by key; large files use multipart upload." },
      { title: "Set permissions", detail: "Bucket policies / IAM, never public unless intentional." },
      { title: "Add lifecycle", detail: "Transition to IA/Glacier and expire old versions." },
    ],
    options: [
      { name: "Storage class", effect: "Standard (hot), Intelligent-Tiering (auto), Standard-IA, One Zone-IA, Glacier (cold)." },
      { name: "Versioning", effect: "Keeps every overwrite/delete as a version — protects against accidental deletion." },
      { name: "Block Public Access", effect: "Account/bucket guard that overrides ACLs and policies to prevent public exposure." },
      { name: "Encryption (SSE-S3/KMS)", effect: "Server-side encryption at rest; KMS gives you key control and audit." },
    ],
    code: {
      lang: "bash",
      title: "Sync a dataset",
      code: `aws s3 sync ./data s3://my-bucket/data --storage-class INTELLIGENT_TIERING\\naws s3 ls s3://my-bucket/data --recursive --human-readable`,
      note: "sync only copies changed files — ideal for repeated dataset pushes.",
    },
  },
  {
    slug: "ebs",
    name: "Amazon EBS",
    category: "storage",
    tagline: "Block volumes that persist with your EC2.",
    summary:
      "Elastic Block Store provides durable SSD/HDD volumes attachable to EC2, sized and tuned for IOPS/throughput.",
    flow: { nodes: ["EC2 instance", "EBS volume", "AZ-locked", "Snapshot to S3"], note: "one AZ per volume" },
    internal: [
      "Volumes live in a single AZ and are replicated within it; snapshots are incremental and stored in S3.",
      "gp3 decouples IOPS/throughput from size; io2 Block Express reaches very high IOPS for databases.",
      "You can resize and change type online, and clone via snapshots.",
    ],
    steps: [
      { title: "Create a volume", detail: "Choose type/size in the instance's AZ." },
      { title: "Attach to EC2", detail: "Mount as a block device, then format/mount in the OS." },
      { title: "Tune performance", detail: "Provision IOPS/throughput for gp3/io2." },
      { title: "Snapshot", detail: "Schedule snapshots to S3 for backup/DR." },
    ],
    options: [
      { name: "Volume type (gp3/io2/st1/sc1)", effect: "gp3 = balanced SSD, io2 = high-IOPS DB, st1/sc1 = cheap throughput HDD." },
      { name: "IOPS / throughput", effect: "gp3 lets you set these independently of volume size." },
      { name: "Multi-Attach (io2)", effect: "Lets several EC2 instances share one volume (clustered filesystems)." },
      { name: "Encryption", effect: "Volume + snapshots encrypted with KMS keys." },
    ],
    code: {
      lang: "bash",
      title: "Create + attach",
      code: `VOL=$(aws ec2 create-volume --availability-zone us-east-1a \\\\\\n  --size 500 --volume-type gp3 --query VolumeId --output text)\\naws ec2 attach-volume --volume-id $VOL --instance-id i-0123 --device /dev/sdf`,
      note: "EBS is AZ-scoped — the instance must be in the same AZ.",
    },
  },
  {
    slug: "efs",
    name: "Amazon EFS",
    category: "storage",
    tagline: "Shared POSIX file storage.",
    summary:
      "Elastic File System is an NFS mount that many EC2/containers can share concurrently, growing and shrinking automatically.",
    flow: { nodes: ["EC2 A", "EFS mount target", "EC2 B", "Shared files"], note: "NFSv4, pay for what you use" },
    internal: [
      "Data is stored across AZs and accessed through mount targets in each subnet; the file protocol is NFS.",
      "Burst vs elastic throughput modes change how throughput scales with stored volume.",
      "Lifecycle management moves infrequent files to EFS IA automatically.",
    ],
    steps: [
      { title: "Create the file system", detail: "Pick VPC, encryption and performance mode." },
      { title: "Add mount targets", detail: "One per subnet/AZ with a security group." },
      { title: "Mount on clients", detail: "`mount -t nfs4 <target>:/ /mnt`" },
    ],
    options: [
      { name: "Performance mode (General/Max I/O)", effect: "General Purpose for latency; Max I/O for massively parallel throughput." },
      { name: "Throughput mode (Bursting/Elastic)", effect: "Elastic scales throughput with usage; Bursting uses credits." },
      { name: "IA lifecycle", effect: "Automatically moves cold files to a cheaper class." },
    ],
    code: {
      lang: "bash",
      title: "Mount EFS",
      code: `sudo mount -t nfs4 -o nfsvers=4.1 fs-0123:/ /mnt/efs`,
      note: "Install the amazon-efs-utils helper for TLS + auto-retry.",
    },
  },

  /* ---------------------------- DATABASE ---------------------------- */
  {
    slug: "rds",
    name: "Amazon RDS",
    category: "database",
    tagline: "Managed relational databases.",
    summary:
      "Run MySQL/PostgreSQL/MariaDB/Oracle/SQL Server without managing the host: automated backups, patching and Multi-AZ failover.",
    flow: { nodes: ["App", "Primary DB", "Synchronous standby (Multi-AZ)", "Read replicas"], note: "failover in ~60s" },
    internal: [
      "RDS runs the engine on EC2 with an EBS backend and manages replication, backups and patching.",
      "Multi-AZ keeps a synchronous standby in another AZ for automatic failover; read replicas are asynchronous for scaling reads.",
      "Backups are continuous (PITR) plus daily snapshots stored in S3.",
    ],
    steps: [
      { title: "Choose engine + version", detail: "PostgreSQL, MySQL, etc." },
      { title: "Size the instance", detail: "Instance class sets vCPU/RAM; storage type sets IOPS." },
      { title: "Enable Multi-AZ", detail: "For production resilience." },
      { title: "Add read replicas", detail: "To scale read traffic." },
    ],
    options: [
      { name: "Multi-AZ", effect: "Synchronous standby + automatic failover; doubles cost, near-zero data loss." },
      { name: "Storage type (gp3/io1)", effect: "gp3 for general, io1/io2 for high consistent IOPS." },
      { name: "Backup retention", effect: "Enables point-in-time recovery window (0–35 days)." },
      { name: "Parameter group", effect: "Engine config knobs (max_connections, shared_buffers…)." },
    ],
    code: {
      lang: "bash",
      title: "Create a Postgres DB",
      code: `aws rds create-db-instance \\\\\\n  --db-instance-identifier prod-db \\\\\\n  --engine postgres --db-instance-class db.m7g.large \\\\\\n  --allocated-storage 200 --multi-az \\\\\\n  --master-username admin --manage-master-user-password`,
      note: "--manage-master-user-password stores the secret in Secrets Manager.",
    },
  },
  {
    slug: "dynamodb",
    name: "Amazon DynamoDB",
    category: "database",
    tagline: "Serverless key-value / document store.",
    summary:
      "A fully managed NoSQL database with single-digit-millisecond latency at any scale, billed on demand or provisioned capacity.",
    flow: { nodes: ["App", "Partition key", "Partition (hash)", "Replication (3 AZ)"], note: "key → partition → replicas" },
    internal: [
      "The partition key hashes to a partition; each partition is replicated to three AZs with a leader.",
      "On-demand mode auto-adjusts throughput; provisioned mode needs RCU/WCU and optional auto scaling.",
      "Global tables replicate to other regions; streams emit change events; DAX caches reads.",
    ],
    steps: [
      { title: "Design the key schema", detail: "Partition + sort key decide access patterns — design queries first." },
      { title: "Create the table", detail: "On-demand or provisioned, with indexes." },
      { title: "Access via SDK", detail: "GetItem/PutItem/Query/Scan." },
    ],
    options: [
      { name: "Capacity mode (on-demand/provisioned)", effect: "On-demand is hands-off; provisioned is cheaper at steady known load." },
      { name: "Partition vs sort key", effect: "Partition spreads writes; sort enables range queries within a partition." },
      { name: "Global secondary index", effect: "An alternate key for different query patterns (eventual consistency)." },
      { name: "TTL", effect: "Auto-expires items by timestamp attribute — great for sessions." },
    ],
    code: {
      lang: "bash",
      title: "Put an item",
      code: `aws dynamodb put-item --table-name users \\\\\\n  --item '{"userId":{"S":"u-1"},"name":{"S":"Ada"},"age":{"N":"36"}}'`,
      note: "Avoid Scan in production — Query on the partition key instead.",
    },
  },
  {
    slug: "elasticache",
    name: "Amazon ElastiCache",
    category: "database",
    tagline: "Managed Redis / Memcached.",
    summary:
      "In-memory caching to cut database load and latency, with Redis (data structures, replication, failover) or Memcached (simple).",
    flow: { nodes: ["App", "Cache node (Redis)", "TTL/eviction", "Origin DB"], note: "cache-aside pattern" },
    internal: [
      "Redis runs in a cluster with a primary and replicas across AZs; automatic failover promotes a replica.",
      "Cluster mode shards keys across shards; each shard has its own primary/replica set.",
      "Eviction policies (LRU/LFU/TTL) decide what to drop under memory pressure.",
    ],
    steps: [
      { title: "Choose engine + node type", detail: "Redis for rich features, Memcached for plain KV." },
      { title: "Enable cluster mode (optional)", detail: "Shard for scale." },
      { title: "Connect with cache-aside", detail: "Read cache → on miss read DB → write back with TTL." },
    ],
    options: [
      { name: "Cluster mode", effect: "Shards data across multiple shards for horizontal scale." },
      { name: "Eviction policy", effect: "allkeys-lru, volatile-lru, noeviction… controls memory behavior." },
      { name: "Multi-AZ + auto failover", effect: "Keeps a replica ready to promote." },
      { name: "Snapshot / persistence", effect: "RDB/AOF for recovery." },
    ],
    code: {
      lang: "python",
      title: "Cache-aside",
      code: `v = cache.get(key)\\nif v is None:\\n    v = db.load(key)\\n    cache.set(key, v, ex=60)   # 60s TTL\\nreturn v`,
      note: "Always set a TTL so a hot key cannot live forever.",
    },
  },

  /* ---------------------------- NETWORKING ---------------------------- */
  {
    slug: "vpc",
    name: "Amazon VPC",
    category: "network",
    tagline: "Your private network in the cloud.",
    summary:
      "A logically isolated network with CIDR ranges, subnets, route tables, gateways and security controls.",
    flow: { nodes: ["Internet GW", "Public subnet", "NAT GW", "Private subnet"], note: "public in, private out via NAT" },
    internal: [
      "A VPC is a soft-network overlay; subnets map to AZs and inherit route tables.",
      "Security groups are stateful instance firewalls; NACLs are stateless subnet filters.",
      "NAT gateways let private subnets egress without inbound exposure; VPC peering/PrivateLink connect networks privately.",
    ],
    steps: [
      { title: "Define CIDR", detail: "Pick a non-overlapping IP range (e.g. 10.0.0.0/16)." },
      { title: "Create subnets", detail: "Public + private per AZ." },
      { title: "Wire routing", detail: "IGW for public, NAT for private egress." },
      { title: "Layer security", detail: "Security groups per role, NACLs as backstop." },
    ],
    options: [
      { name: "Subnet type (public/private)", effect: "Public has a route to an internet gateway; private does not." },
      { name: "NAT gateway vs instance", effect: "Managed NAT scales and is highly available; NAT instance is cheaper/self-managed." },
      { name: "Security group vs NACL", effect: "SG = stateful, instance-level, allow-only; NACL = stateless, subnet-level, allow/deny." },
      { name: "VPC endpoints", effect: "Reach AWS services (S3/DynamoDB) without traversing the internet." },
    ],
    code: {
      lang: "bash",
      title: "Create a VPC + subnet",
      code: `VPC=$(aws ec2 create-vpc --cidr-block 10.0.0.0/16 --query Vpc.VpcId --output text)\\naws ec2 create-subnet --vpc-id $VPC --cidr-block 10.0.1.0/24 --availability-zone us-east-1a`,
      note: "Subnets are AZ-scoped; a VPC can span an entire region.",
    },
  },
  {
    slug: "route53",
    name: "Amazon Route 53",
    category: "network",
    tagline: "DNS + health-checked routing.",
    summary:
      "Authoritative DNS with routing policies (simple, weighted, latency, failover, geolocation) and health checks.",
    flow: { nodes: ["User", "Route 53", "Policy", "Healthy endpoint"], note: "answers by policy + health" },
    internal: [
      "Route 53 is an anycast DNS network; resolver nodes answer from the edge with low latency.",
      "Routing policies select records; health checks remove unhealthy targets automatically.",
      "Alias records target AWS resources (ELB/CloudFront) for free, no TTL.",
    ],
    steps: [
      { title: "Create a hosted zone", detail: "For your domain." },
      { title: "Add records", detail: "A/AAAA/CNAME/alias with a routing policy." },
      { title: "Attach health checks", detail: "For failover/latency policies." },
    ],
    options: [
      { name: "Routing policy", effect: "Simple, Weighted (canary), Latency, Failover, Geolocation, Multi-value." },
      { name: "Alias vs CNAME", effect: "Alias points at AWS resources at no query cost and supports zone apex." },
      { name: "Health check type", effect: "Endpoint, calculated, or CloudWatch alarm-driven." },
    ],
    code: {
      lang: "bash",
      title: "Weighted (canary) record",
      code: `aws route53 change-resource-record-sets --hosted-zone-id Z123 \\\\\\n  --change-batch '{"Changes":[{"Action":"UPSERT","ResourceRecordSet":{\\n    "Name":"app.example.com","Type":"A","SetIdentifier":"v2",\\n    "Weight":10,"AliasTarget":{"HostedZoneId":"Z...","DNSName":"...","EvaluateTargetHealth":true}}}]}'`,
      note: "Weight 10 vs 90 shifts 10% of traffic to the new version.",
    },
  },
  {
    slug: "cloudfront",
    name: "Amazon CloudFront",
    category: "network",
    tagline: "Global CDN with edge caching.",
    summary:
      "Caches content at 600+ edge locations, terminating TLS close to users and shielding your origin.",
    flow: { nodes: ["User (edge)", "CloudFront PoP", "Origin (S3/ALB)"], note: "cache hit at edge" },
    internal: [
      "Requests hit the nearest point of presence; cached objects are served without touching origin.",
      "Behaviors match path patterns to origins, TTLs and allowed methods; signed URLs/cookies protect content.",
      "Origin Shield adds a second cache tier to protect the origin from cache-miss storms.",
    ],
    steps: [
      { title: "Create a distribution", detail: "Add origin(s) and default behavior." },
      { title: "Set caching", detail: "TTLs and cache policies per path." },
      { title: "Attach a domain + cert", detail: "ACM certificate (us-east-1) for HTTPS." },
      { title: "Protect (optional)", detail: "WAF + signed URLs." },
    ],
    options: [
      { name: "Cache policy / TTL", effect: "How long and what to cache (headers, query strings)." },
      { name: "Price class", effect: "Edge regions used — PriceClass_100 is cheapest/global-ish." },
      { name: "Origin Shield", effect: "Extra caching layer to collapse origin requests." },
      { name: "Signed URL/cookies", effect: "Time-limited access to private media." },
    ],
    code: {
      lang: "bash",
      title: "Invalidate cache",
      code: `aws cloudfront create-invalidation \\\\\\n  --distribution-id E123 --paths "/index.html"`,
      note: "Invalidation removes an edge-cached object before its TTL expires.",
    },
  },
  {
    slug: "elb",
    name: "Elastic Load Balancing",
    category: "network",
    tagline: "Distribute traffic across targets.",
    summary:
      "ALB (HTTP/L7), NLB (TCP/UDP/L4) and GWLB route and health-check traffic to EC2, ECS, EKS or Lambda targets.",
    flow: { nodes: ["Clients", "LB (ALB/NLB)", "Target group", "Healthy targets"], note: "L7 vs L4" },
    internal: [
      "The LB is a managed, horizontally scaled fleet of nodes in your subnets; DNS returns their IPs.",
      "ALB terminates HTTP and routes by path/host; NLB preserves source IP and handles extreme throughput.",
      "Health checks remove bad targets; cross-zone balancing spreads load evenly.",
    ],
    steps: [
      { title: "Choose LB type", detail: "ALB for web, NLB for TCP/UDP, GWLB for appliances." },
      { title: "Create target group", detail: "Instances/IPs/Lambda + health check." },
      { title: "Add listener + rules", detail: "Port/protocol and path/host routing." },
    ],
    options: [
      { name: "Type (ALB/NLB/GWLB)", effect: "Layer-7 features vs raw layer-4 throughput vs transparent appliance routing." },
      { name: "Sticky sessions", effect: "Route a client to the same target (ALB cookie)." },
      { name: "Cross-zone balancing", effect: "Balance across all AZs, not just local ones." },
      { name: "Idle timeout / deregistration delay", effect: "Connection draining behavior." },
    ],
    code: {
      lang: "bash",
      title: "Path-based rule",
      code: `aws elbv2 create-rule --listener-arn $L \\\\\\n  --priority 10 --conditions Field=path-pattern,Values='/api/*' \\\\\\n  --actions Type=forward,TargetGroupArn=$TG`,
      note: "ALB rules let one LB front many services by path/host.",
    },
  },

  /* ---------------------------- SECURITY ---------------------------- */
  {
    slug: "iam",
    name: "AWS IAM",
    category: "security",
    tagline: "Who can do what.",
    summary:
      "Identities (users/roles) and policies (allow/deny JSON) that authorize every API call across AWS.",
    flow: { nodes: ["Principal", "Policy (allow/deny)", "Action + Resource", "Allow/Deny"], note: "explicit deny wins" },
    internal: [
      "Every request is evaluated: identity policy + resource policy + permissions boundaries + SCPs; an explicit Deny always wins.",
      "Roles are assumed via STS for temporary credentials — the preferred pattern over long-lived keys.",
      "Policies are JSON with Effect/Action/Resource/Condition; conditions add IP, MFA, tag constraints.",
    ],
    steps: [
      { title: "Prefer roles", detail: "Assign roles to EC2/EKS/Lambda instead of access keys." },
      { title: "Least privilege", detail: "Scope Action + Resource tightly; use conditions." },
      { title: "Guardrails", detail: "SCPs (orgs) and permissions boundaries cap maximum privilege." },
    ],
    options: [
      { name: "Identity vs resource policy", effect: "Identity attaches to a principal; resource attaches to a resource (e.g., S3 bucket)." },
      { name: "Managed vs inline", effect: "Managed policies are reusable/attachable; inline is 1:1 with the identity." },
      { name: "Permission boundary", effect: "Caps the max permissions an identity can ever have." },
      { name: "Condition keys", effect: "aws:SourceIp, aws:MultiFactorAuthPresent, tag checks…" },
    ],
    code: {
      lang: "json",
      title: "A least-privilege policy",
      code: `{ "Effect": "Allow",\\n  "Action": ["s3:GetObject","s3:PutObject"],\\n  "Resource": "arn:aws:s3:::my-bucket/public/*",\\n  "Condition": { "IpAddress": { "aws:SourceIp": "10.0.0.0/8" } } }`,
      note: "No \"*\" action or resource — scoped to one prefix and one network.",
    },
  },
  {
    slug: "kms",
    name: "AWS KMS",
    category: "security",
    tagline: "Managed encryption keys.",
    summary:
      "Create and control keys that encrypt data across AWS; keys never leave FIPS-validated HSMs.",
    flow: { nodes: ["Caller", "KMS key", "Encrypt/Decrypt", "Data key"], note: "envelope encryption" },
    internal: [
      "KMS stores keys in HSMs; you call Encrypt/Decrypt or GenerateDataKey.",
      "Envelope encryption: KMS makes a data key, you encrypt data locally with it, and store the wrapped key.",
      "Key policies + grants define who may use a key; automatic annual rotation is supported.",
    ],
    steps: [
      { title: "Create a key", detail: "Symmetric or asymmetric, with a key policy." },
      { title: "Grant usage", detail: "Key policy + IAM + grants." },
      { title: "Encrypt", detail: "Use directly or via envelope encryption." },
    ],
    options: [
      { name: "Key spec (sym/asym)", effect: "Symmetric for bulk data; asymmetric for signing/encrypting small payloads." },
      { name: "Key policy", effect: "The root of authority for the key — who can administer/use it." },
      { name: "Rotation", effect: "Annual automatic rotation of backing material." },
      { name: "Multi-Region keys", effect: "Replicate a key to other regions for DR." },
    ],
    code: {
      lang: "bash",
      title: "Generate a data key",
      code: `aws kms generate-data-key --key-id alias/my-key \\\\\\n  --key-spec AES_256 --query '[Plaintext,CiphertextBlob]' --output text`,
      note: "Encrypt data with the plaintext, store the ciphertext blob alongside it.",
    },
  },
  {
    slug: "cognito",
    name: "Amazon Cognito",
    category: "security",
    tagline: "Sign-up/sign-in for your app.",
    summary:
      "User pools (auth) and identity pools (AWS credentials) so apps can authenticate users and reach AWS resources.",
    flow: { nodes: ["App", "User pool (login)", "JWT", "Identity pool → temp AWS creds"], note: "authN then authZ" },
    internal: [
      "User pools handle sign-up, MFA, federation and issue JWTs; identity pools trade a JWT for temporary STS credentials.",
      "Cognito supports social/enterprise federation (OIDC/SAML) and hosted UI.",
      "Triggers (Lambda) customize the auth flow (pre-signup, post-auth).",
    ],
    steps: [
      { title: "Create a user pool", detail: "Attributes, password policy, MFA." },
      { title: "Add an app client", detail: "Callback URLs, flows." },
      { title: "Add identity pool", detail: "Map roles for authenticated/unauthenticated users." },
    ],
    options: [
      { name: "MFA", effect: "Required/optional TOTP or SMS." },
      { name: "Password policy", effect: "Complexity and rotation." },
      { name: "Federation", effect: "Google/Apple/SAML/OIDC sign-in." },
      { name: "Token expiry", effect: "ID/access/refresh token lifetimes." },
    ],
    code: {
      lang: "javascript",
      title: "Sign in (Amplify-style)",
      code: `import { signIn } from 'aws-amplify/auth';\\nawait signIn({ username, password });\\n// returns tokens; identity pool then vends AWS creds`,
      note: "Never embed long-lived AWS keys in a client app — use identity pools.",
    },
  },

  /* ---------------------------- INTEGRATION ---------------------------- */
  {
    slug: "sqs",
    name: "Amazon SQS",
    category: "integration",
    tagline: "Durable message queue.",
    summary:
      "Pull-based queue that decouples producers and consumers, with standard (at-least-once) or FIFO (exactly-once ordering) modes.",
    flow: { nodes: ["Producer", "SQS queue", "Consumer (poll)", "Delete"], note: "at-least-once" },
    internal: [
      "Messages are stored redundantly; consumers long-poll and delete on success; the visibility timeout hides in-flight messages.",
      "Standard mode is best-effort ordering; FIFO guarantees order and dedup via MessageGroupId + dedup ID.",
      "DLQs capture messages that exceed maxReceiveCount.",
    ],
    steps: [
      { title: "Create a queue", detail: "Standard or FIFO." },
      { title: "Send messages", detail: "Producers enqueue work." },
      { title: "Poll + process", detail: "Consumers delete after processing." },
    ],
    options: [
      { name: "Queue type (Standard/FIFO)", effect: "Throughput & best-effort vs strict ordering + exactly-once." },
      { name: "Visibility timeout", effect: "How long a received message is hidden while processing." },
      { name: "DLQ + maxReceiveCount", effect: "Where poison messages go after N failed receives." },
      { name: "Long polling", effect: "Wait up to 20s for a message — fewer empty responses." },
    ],
    code: {
      lang: "bash",
      title: "Send + receive",
      code: `aws sqs send-message --queue-url $Q --message-body '{"job":1}'\\naws sqs receive-message --queue-url $Q --wait-time-seconds 20`,
      note: "Always delete after successful processing, or the message reappears.",
    },
  },
  {
    slug: "sns",
    name: "Amazon SNS",
    category: "integration",
    tagline: "Pub/sub fan-out.",
    summary:
      "Push a message to many subscribers (SQS, Lambda, HTTP, email) at once via topics.",
    flow: { nodes: ["Publisher", "SNS topic", "Fan-out", "Many subscribers"], note: "one message → many" },
    internal: [
      "A topic fans out to every subscription; filters can route subsets by message attributes.",
      "Delivery is push (unlike SQS pull); HTTP/S subscriber retries with backoff.",
      "SNS→SQS is the common durable fan-out pattern.",
    ],
    steps: [
      { title: "Create a topic", detail: "Standard or FIFO." },
      { title: "Add subscriptions", detail: "Protocol + endpoint, with filter policies." },
      { title: "Publish", detail: "Send a message to the topic ARN." },
    ],
    options: [
      { name: "Protocol", effect: "SQS, Lambda, HTTP(S), email, SMS — the delivery target." },
      { name: "Filter policy", effect: "Only deliver to subscribers matching attributes." },
      { name: "FIFO topic", effect: "Ordered, deduplicated delivery." },
    ],
    code: {
      lang: "bash",
      title: "Publish an event",
      code: `aws sns publish --topic-arn $ARN \\\\\\n  --message '{"event":"deploy"}' --subject deploy`,
      note: "Combine with SQS for durability when a subscriber is offline.",
    },
  },
  {
    slug: "eventbridge",
    name: "Amazon EventBridge",
    category: "integration",
    tagline: "Event bus + rules.",
    summary:
      "A serverless bus that routes events from AWS, SaaS and your apps to targets by pattern rules.",
    flow: { nodes: ["Event source", "Event bus", "Rule (pattern)", "Target"], note: "content-based routing" },
    internal: [
      "Events are JSON; rules match by content pattern and invoke targets (Lambda, SQS, Step Functions…).",
      "Archive/replay retains events for reprocessing; schema registry models event shapes.",
      "SaaS integrations emit events from partners into the bus.",
    ],
    steps: [
      { title: "Define/emit events", detail: "Put Events or enable a source." },
      { title: "Write a rule", detail: "Event pattern + target + input transformer." },
      { title: "Test", detail: "Use the console's pattern tester / sample events." },
    ],
    options: [
      { name: "Event pattern", effect: "JSON match on source/detail fields." },
      { name: "Schedule vs pattern", effect: "Cron/rate trigger vs content match." },
      { name: "Archive & replay", effect: "Retain and re-run historical events." },
      { name: "Input transformer", effect: "Reshape the event before it reaches the target." },
    ],
    code: {
      lang: "json",
      title: "A rule pattern",
      code: `{ "source": ["aws.ec2"], "detail-type": ["EC2 Instance State-change Notification"],\\n  "detail": { "state": ["terminated"] } }`,
      note: "This rule fires a target whenever any EC2 instance terminates.",
    },
  },
  {
    slug: "step-functions",
    name: "AWS Step Functions",
    category: "integration",
    tagline: "Visual serverless workflows.",
    summary:
      "Orchestrate Lambda/ECS/etc. as a state machine with retries, branching and human tasks.",
    flow: { nodes: ["State machine", "Task/Choice", "Retry/Catch", "Result"], note: "durable execution" },
    internal: [
      "A state machine is a JSON (Amazon States Language) graph of states; each transition is checkpointed durably.",
      "Tasks invoke resources; Choice branches; Map fans out; Wait/Succeed/Fail control flow.",
      "Express workflows are low-latency fire-and-forget; Standard workflows are durable/long-running.",
    ],
    steps: [
      { title: "Author the ASL", detail: "States, transitions, retry/catch." },
      { title: "Create the state machine", detail: "Attach an IAM role." },
      { title: "Start executions", detail: "Pass input JSON." },
    ],
    options: [
      { name: "Type (Standard/Express)", effect: "Durable exactly-once vs high-rate at-least-once." },
      { name: "Retry/Catch", effect: "Per-state error handling with backoff." },
      { name: "Map state", effect: "Parallel fan-out over an array." },
    ],
    code: {
      lang: "json",
      title: "A tiny state machine",
      code: `{ "StartAt": "Work", "States": { "Work": { "Type": "Task", "Resource": "arn:...:lambda",\\n    "Retry": [{ "ErrorEquals": ["States.ALL"], "IntervalSeconds": 2, "MaxAttempts": 3 }], "End": true } } }`,
      note: "Retries are declarative — no code needed for backoff.",
    },
  },

  /* ---------------------------- ANALYTICS ---------------------------- */
  {
    slug: "kinesis",
    name: "Amazon Kinesis",
    category: "analytics",
    tagline: "Real-time data streams.",
    summary:
      "Ingest and process streaming data (clicks, logs, telemetry) with Data Streams, Firehose or Analytics.",
    flow: { nodes: ["Producers", "Data stream (shards)", "Consumers", "S3/DB"], note: "ordered per shard" },
    internal: [
      "A stream is divided into shards; each shard is an ordered, replayable log with a 24h–365d retention.",
      "Producers write records keyed by partition key → shard; consumers (KCL/SDK) iterate shards.",
      "Firehose auto-delivers to S3/Redshift/OpenSearch with optional Lambda transforms.",
    ],
    steps: [
      { title: "Create a stream", detail: "Set shard count (or on-demand)." },
      { title: "Produce records", detail: "PutRecord(s) with a partition key." },
      { title: "Consume", detail: "Build a consumer app or use Firehose." },
    ],
    options: [
      { name: "Capacity mode", effect: "Provisioned shards vs on-demand auto-scaling." },
      { name: "Retention", effect: "24h to 365d replay window." },
      { name: "Firehose destination", effect: "S3, Redshift, OpenSearch, HTTP endpoint." },
    ],
    code: {
      lang: "bash",
      title: "Put a record",
      code: `aws kinesis put-record --stream-name events \\\\\\n  --partition-key user-1 --data '{"click":true}'`,
      note: "Same partition key → same shard → preserved order.",
    },
  },
  {
    slug: "athena",
    name: "Amazon Athena",
    category: "analytics",
    tagline: "SQL over S3, serverless.",
    summary:
      "Query petabytes of data in S3 with standard SQL (Presto/Trino engine), paying per data scanned.",
    flow: { nodes: ["S3 data", "Glue catalog", "Athena (SQL)", "Results"], note: "$5/TB scanned" },
    internal: [
      "Athena uses the Glue Data Catalog for schemas and runs queries on a distributed SQL engine.",
      "Columnar formats (Parquet/ORC) + partitions drastically cut bytes scanned and cost.",
      "Workgroups cap usage and encrypt results.",
    ],
    steps: [
      { title: "Catalog the data", detail: "Glue crawler infers schema." },
      { title: "Partition", detail: "Store as /year=/month=/day= for pruning." },
      { title: "Query", detail: "Run SQL; results land in an S3 bucket." },
    ],
    options: [
      { name: "File format", effect: "Parquet/ORC (columnar, compressed) vs CSV/JSON." },
      { name: "Partitioning", effect: "Partition keys let Athena skip irrelevant files." },
      { name: "Workgroup", effect: "Query limits, encryption, result location." },
    ],
    code: {
      lang: "sql",
      title: "Partition-pruned query",
      code: `SELECT gpu, avg(temp) FROM metrics\\nWHERE year=2024 AND month=1   -- prunes partitions\\nGROUP BY gpu;`,
      note: "Filtering on partition columns is what keeps cost low.",
    },
  },

  /* ---------------------------- ML ---------------------------- */
  {
    slug: "sagemaker",
    name: "Amazon SageMaker",
    category: "ml",
    tagline: "Build, train and deploy ML.",
    summary:
      "Managed notebooks, training jobs on GPU fleets, hyperparameter tuning and real-time/batch endpoints.",
    flow: { nodes: ["Notebook/data", "Training job (GPU)", "Model artifact (S3)", "Endpoint"], note: "end-to-end MLOps" },
    internal: [
      "Training jobs run your container on managed GPU instances and write artifacts to S3.",
      "Endpoints host models behind an auto-scaling fleet; variants enable A/B and shadow traffic.",
      "Feature Store, Pipelines and Model Monitor add lineage and drift detection.",
    ],
    steps: [
      { title: "Prepare data", detail: "From S3 into a training channel." },
      { title: "Launch training", detail: "Pick instance type + algorithm/container." },
      { title: "Deploy an endpoint", detail: "Serve predictions with scaling." },
    ],
    options: [
      { name: "Instance type", effect: "CPU/GPU size for training and hosting." },
      { name: "Estimator / container", effect: "Built-in algorithm or your own Docker image." },
      { name: "Endpoint variant weight", effect: "Traffic split for canary/A-B." },
    ],
    code: {
      lang: "python",
      title: "Train + deploy (SDK)",
      code: `from sagemaker.pytorch import PyTorch\\nest = PyTorch(entry_point="train.py", instance_type="ml.g5.xlarge",\\n                  instance_count=1, framework_version="2.1")\\nest.fit({"train": "s3://.../train"})\\npred = est.deploy(initial_instance_count=1, instance_type="ml.g5.xlarge")`,
      note: "g5 = A10G GPU instances, common for inference and fine-tuning.",
    },
  },
  {
    slug: "bedrock",
    name: "Amazon Bedrock",
    category: "ml",
    tagline: "Managed foundation models.",
    summary:
      "Call leading foundation models (and your own) through one API, with knowledge bases, guardrails and agents.",
    flow: { nodes: ["Prompt", "Bedrock (model)", "Knowledge base (RAG)", "Response"], note: "no infra to manage" },
    internal: [
      "Bedrock fronts third-party and Amazon models behind a unified InvokeModel API.",
      "Knowledge Bases do retrieval-augmented generation over your S3 documents via embeddings + vector store.",
      "Guardrails filter content; Agents chain model + tools + knowledge to take actions.",
    ],
    steps: [
      { title: "Enable model access", detail: "Request access to chosen models." },
      { title: "Invoke", detail: "Call InvokeModel / Converse with a prompt." },
      { title: "Add RAG/agents", detail: "Attach a knowledge base or define agent actions." },
    ],
    options: [
      { name: "Model", effect: "Which foundation model to call (size/capability/cost)." },
      { name: "Temperature / top-p", effect: "Randomness of generation." },
      { name: "Knowledge base", effect: "Grounds answers in your documents (RAG)." },
      { name: "Guardrails", effect: "Content filters and denied topics." },
    ],
    code: {
      lang: "bash",
      title: "Invoke a model",
      code: `aws bedrock-runtime invoke-model \\\\\\n  --model-id anthropic.claude-3-sonnet \\\\\\n  --body '{"prompt":"Explain racks","max_tokens":200}' out.txt`,
      note: "The Converse API gives a uniform message format across models.",
    },
  },

  /* ---------------------------- MANAGEMENT ---------------------------- */
  {
    slug: "cloudwatch",
    name: "Amazon CloudWatch",
    category: "management",
    tagline: "Metrics, logs, alarms.",
    summary:
      "Collect telemetry and act on it: dashboards, alarms, log insights and anomaly detection.",
    flow: { nodes: ["Resources", "Metrics/Logs", "Alarm", "SNS/Auto Scaling"], note: "observe → alert" },
    internal: [
      "The agent/API publishes metrics and logs; alarms evaluate thresholds and trigger actions.",
      "Logs Insights queries logs with a SQL-like language; metric math combines series.",
      "Container/lambda insights add prebuilt telemetry.",
    ],
    steps: [
      { title: "Emit telemetry", detail: "Agent or PutMetricData." },
      { title: "Build dashboards", detail: "Pin key graphs." },
      { title: "Create alarms", detail: "Threshold + action (SNS, ASG, EC2)." },
    ],
    options: [
      { name: "Alarm threshold / period", effect: "When and how long a breach must persist." },
      { name: "Log retention", effect: "How long logs are kept (cost)." },
      { name: "Anomaly detection", effect: "Model expected range instead of a static threshold." },
    ],
    code: {
      lang: "bash",
      title: "Put a metric + alarm",
      code: `aws cloudwatch put-metric-data --namespace Custom \\\\\\n  --metric-name GpuTemp --value 88\\naws cloudwatch put-metric-alarm --alarm-name GpuHot \\\\\\n  --metric-name GpuTemp --namespace Custom --statistic Average \\\\\\n  --period 60 --evaluation-periods 2 --threshold 85 \\\\\\n  --comparison-operator GreaterThanThreshold --alarm-actions $SNS`,
      note: "Two consecutive breaching periods avoid flapping.",
    },
  },
  {
    slug: "cloudformation",
    name: "AWS CloudFormation",
    category: "management",
    tagline: "Infrastructure as code.",
    summary:
      "Declare a stack of resources in YAML/JSON; CloudFormation creates, updates and deletes them as a unit.",
    flow: { nodes: ["Template", "Stack", "Resources", "Outputs"], note: "declarative infra" },
    internal: [
      "A template lists resources with dependencies; CFN resolves order and calls the underlying APIs.",
      "Change sets preview an update before applying; drift detection spots manual changes.",
      "Stacks support nested stacks and macros for reuse.",
    ],
    steps: [
      { title: "Write a template", detail: "Resources + parameters + outputs." },
      { title: "Create the stack", detail: "Deploy via console/CLI." },
      { title: "Update via change set", detail: "Preview then execute." },
    ],
    options: [
      { name: "Parameters", effect: "Inputs (size, name) that make templates reusable." },
      { name: "Change set", effect: "Preview of add/modify/remove before applying." },
      { name: "Deletion policy", effect: "Retain/Snapshot resources on stack delete." },
    ],
    code: {
      lang: "yaml",
      title: "A minimal stack",
      code: `Resources:\\n  Bucket:\\n    Type: AWS::S3::Bucket\\n    Properties:\\n      BucketName: !Sub "\${AWS::StackName}-data"\\nOutputs:\\n  Name:\\n    Value: !Ref Bucket`,
      note: "The same pattern works in Terraform/CDK — declarative is the idea.",
    },
  },

  /* ---------------------------- MIGRATION ---------------------------- */
  {
    slug: "snowball",
    name: "AWS Snowball",
    category: "migration",
    tagline: "Physical data transfer appliance.",
    summary:
      "Ship a ruggedized device to move petabytes into/out of AWS when the network cannot keep up.",
    flow: { nodes: ["On-prem data", "Snowball device", "Ship to AWS", "S3"], note: "petabytes, offline" },
    internal: [
      "A Snowball is a sealed, encrypted storage appliance; you copy data with the client, then ship it.",
      "AWS ingests and deposits into S3; the device is wiped (NIST) after import.",
      "Snowball Edge adds compute (Lambda/EC2) at the edge.",
    ],
    steps: [
      { title: "Create a job", detail: "Choose size and destination." },
      { title: "Receive + load", detail: "Copy data with the Snowball client." },
      { title: "Ship back", detail: "AWS ingests to S3." },
    ],
    options: [
      { name: "Device type", effect: "Storage-only vs Edge (with compute)." },
      { name: "Job type", effect: "Import into S3 or export out." },
    ],
    code: {
      lang: "bash",
      title: "Copy with the client",
      code: `snowballcp --source /data --dest s3://my-bucket /local-mount`,
      note: "Use when 10 Gbps links would take weeks — shipping wins.",
    },
  },
];

export const servicesBySlug = Object.fromEntries(
  awsServices.map((s) => [s.slug, s])
);

export function getService(slug: string) {
  return servicesBySlug[slug];
}

export function servicesInCategory(categoryId: string) {
  return awsServices.filter((s) => s.category === categoryId);
}

export function categoryOf(id: string) {
  return awsCategories.find((c) => c.id === id);
}
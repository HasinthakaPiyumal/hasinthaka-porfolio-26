import type { Project } from "@/lib/data";

// Shown only when the portfolio store has no projects
export const defaultProjects: Project[] = [
  {
    num: "01",
    title: "Zenlise: Automated App Publishing",
    category: "Full-Stack",
    year: "2026",
    description: "Microservices platform in Go & Python automating app deployment and store compliance checks with Redis task queues & Azure cloud.",
    fullDescription:
      "Zenlise is an enterprise microservice platform engineered to streamline and automate multi-platform app publishing workflows. Built with Go microservices and Python automation workers, the architecture features asynchronous task queues powered by Redis and automated cloud deployment pipelines on Azure cloud infrastructure.",
    tags: ["Go", "Python", "Next.js", "Redis", "Docker", "Azure"],
    images: [
      "/images/projects/zenlise.jpg",
      "/images/projects/documind.jpg",
      "/images/projects/shopease.jpg",
    ],
    githubUrl: "https://github.com/HasinthakaPiyumal",
    demoUrl: "https://zenlise.dev",
  },
  {
    num: "02",
    title: "Northstar Face Recognition System",
    category: "Backend & AI",
    year: "2026",
    description: "Edge-based facial recognition entry system using Flutter & MobileFaceNet with real-time anti-spoofing and liveness detection algorithms.",
    fullDescription:
      "Northstar is an edge-native biometric entry control platform. Utilizing TensorFlow Lite MobileFaceNet embeddings on client hardware, it performs real-time liveness verification, anti-spoofing texture detection, and instant vector matching for secure access management.",
    tags: ["Flutter", "TensorFlow Lite", "Python", "Edge AI"],
    images: [
      "/images/projects/hippocortex.jpg",
      "/images/projects/zenlise.jpg",
      "/images/projects/documind.jpg",
    ],
    githubUrl: "https://github.com/HasinthakaPiyumal",
    moreUrl: "https://arxiv.org/abs/2607.00558",
  },
  {
    num: "03",
    title: "Fuel-Master Quota Management",
    category: "Full-Stack",
    year: "2025",
    description: "3-tier monorepo system with Spring Boot backend, JWT RBAC, React admin dashboard, and Flutter mobile app with real-time field operations.",
    fullDescription:
      "Fuel-Master is a production-grade 3-tier enterprise quota management system. Built as a monorepo, it features a Spring Boot backend API with granular JWT role-based access control, a high-density React analytics dashboard, and a Flutter mobile app deployed to field operators for real-time validation.",
    tags: ["Java", "Spring Boot", "React", "Flutter", "PostgreSQL"],
    images: [
      "/images/projects/shopease.jpg",
      "/images/projects/hippocortex.jpg",
      "/images/projects/zenlise.jpg",
    ],
    githubUrl: "https://github.com/HasinthakaPiyumal",
    demoUrl: "https://fuelmaster.dev",
    moreUrl: "https://github.com/HasinthakaPiyumal",
  },
  {
    num: "04",
    title: "Northstar Production Fitness Suite",
    category: "Mobile Apps",
    year: "2026",
    description: "Full-featured iOS & Android fitness management suite deployed to production stores with HealthKit/Google Fit telemetry sync.",
    fullDescription:
      "Northstar Production Fitness Suite is a commercial mobile application ecosystem published on iOS App Store and Google Play Store. It syncs real-time biometric telemetry via Apple HealthKit and Google Fit APIs, supported by a scalable Firebase backend and customized REST API integrations.",
    tags: ["Flutter", "Firebase", "REST APIs", "iOS/Android"],
    images: [
      "/images/projects/documind.jpg",
      "/images/projects/shopease.jpg",
      "/images/projects/hippocortex.jpg",
    ],
    demoUrl: "https://apps.apple.com",
  },
  {
    num: "05",
    title: "DocuMind AI - Intelligent PDF Assistant",
    category: "Backend & AI",
    year: "2026",
    description: "Enterprise PDF document intelligence system with vector embeddings, semantic RAG search, and interactive AI chat assistant.",
    fullDescription:
      "DocuMind AI is an enterprise document intelligence platform capable of parsing large PDF document libraries, extracting vector embeddings, running high-accuracy semantic RAG retrieval, and generating grounded responses with exact page citations.",
    tags: ["Python", "FastAPI", "React", "TailwindCSS", "Vector DB"],
    images: [
      "/images/projects/documind.jpg",
      "/images/projects/zenlise.jpg",
    ],
    githubUrl: "https://github.com/HasinthakaPiyumal",
    demoUrl: "https://documind-ai.dev",
  },
  {
    num: "06",
    title: "Distributed Task Queue Engine",
    category: "Backend & AI",
    year: "2025",
    description: "High-throughput asynchronous job processing engine written in Go with Redis queue backend, failure retries, and metrics dashboard.",
    fullDescription:
      "A distributed, high-performance background job processing framework built in Go. Features concurrent worker pools, Redis-backed persistent state, customizable retry backoffs, dead-letter queue routing, and Prometheus metrics telemetry.",
    tags: ["Go", "Redis", "Docker", "Prometheus"],
    images: [
      "/images/projects/zenlise.jpg",
      "/images/projects/shopease.jpg",
    ],
    githubUrl: "https://github.com/HasinthakaPiyumal",
  },
  {
    num: "07",
    title: "WSO2 Enterprise Gateway Extension Suite",
    category: "Open Source",
    year: "2025",
    description: "API management extensions, OAuth2 custom authenticators, and Identity Server integration plugins built for enterprise middleware.",
    fullDescription:
      "Contributed enterprise middleware extensions to WSO2 API Manager and Identity Server. Developed custom Java/Ballerina OAuth2 authenticators, request transformation handlers, and rate-limiting enforcement interceptors.",
    tags: ["Java", "Spring Boot", "Ballerina", "OAuth2"],
    images: [
      "/images/projects/hippocortex.jpg",
      "/images/projects/documind.jpg",
    ],
    githubUrl: "https://github.com/HasinthakaPiyumal",
    moreUrl: "https://wso2.com",
  },
  {
    num: "08",
    title: "Call-Graph AI Pattern Extractor",
    category: "Backend & AI",
    year: "2024",
    description: "Empirical methodology tool for detecting AI architectural patterns in software repositories using call-graph community chunking.",
    fullDescription:
      "Research software tool powering the arXiv:2607.00558 publication. Extracts abstract syntax trees and call-graphs from multi-language code bases to detect and classify AI design pattern prevalence.",
    tags: ["Python", "NetworkX", "ArXiv", "Scikit-Learn"],
    images: [
      "/images/projects/shopease.jpg",
      "/images/projects/zenlise.jpg",
    ],
    githubUrl: "https://github.com/HasinthakaPiyumal",
    moreUrl: "https://arxiv.org/abs/2607.00558",
  },
];

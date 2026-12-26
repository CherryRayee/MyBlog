export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  details: string;
  topics: string[];
  featured: boolean;
  resource?: {
    href: string;
    label: string;
  };
}

export const projects: Project[] = [
  {
    id: "bev-perception",
    title: "BEV perception",
    category: "AUTONOMOUS DRIVING",
    description: "Six months working on bird's-eye-view perception for autonomous driving.",
    details:
      "My experience also includes camera calibration and monitoring for autonomous-driving systems at Bosch China.",
    topics: ["Perception", "BEV", "Calibration"],
    featured: false,
  },
  {
    id: "ul-slam",
    title: "UL-SLAM",
    category: "VISUAL SLAM",
    description:
      "A monocular SLAM system that combines points, structural and non-structural lines, and geometric constraints for localization in challenging environments.",
    details:
      "The system uses line matching, robust triangulation, and structural constraints to improve localization and mapping in structured, low-texture scenes.",
    topics: ["Monocular SLAM", "Point-line features", "Geometric optimization"],
    featured: true,
    resource: {
      href: "https://ieeexplore.ieee.org/document/10488029",
      label: "Read the paper",
    },
  },
  {
    id: "fa-barf",
    title: "FA-BARF",
    category: "NEURAL RECONSTRUCTION",
    description:
      "Frequency-adaptive bundle adjustment jointly refines camera poses and NeRF representations from noisy initial poses.",
    details:
      "The method uses spatial uncertainty to adapt frequency filtering, improving the stability of joint pose and scene optimization.",
    topics: ["NeRF", "Bundle adjustment", "Pose estimation"],
    featured: true,
    resource: {
      href: "https://arxiv.org/abs/2503.12086",
      label: "View the preprint",
    },
  },
  {
    id: "gs-mappoints-slam",
    title: "GS-MapPoints Coupling SLAM",
    category: "GAUSSIAN SPLATTING",
    description:
      "An incremental map representation combining Gaussian Splatting with ORB-SLAM3, built with C++, CUDA, and OpenGL.",
    details:
      "A research collaboration with Tsinghua University and TUM's CAMP Lab exploring Gaussian and point-based representations for SLAM.",
    topics: ["Gaussian Splatting", "ORB-SLAM3", "C++ / CUDA / OpenGL"],
    featured: true,
    resource: {
      href: "https://github.com/eleanorchienqr/gs_orb",
      label: "Explore the code",
    },
  },
  {
    id: "dynamic-urban-reconstruction",
    title: "Dynamic urban reconstruction",
    category: "RECONSTRUCTION & SIMULATION",
    description:
      "Thesis work on Gaussian Splatting for dynamic streetscapes. At ZERON, I also worked on driving-scene reconstruction for simulation.",
    details:
      "The thesis research combines vehicle-motion constraints and geometric propagation to model moving vehicles and weak-texture backgrounds.",
    topics: ["3D Gaussian Splatting", "Dynamic scenes", "Simulation"],
    featured: true,
  },
];

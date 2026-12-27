export type TrafficTemplate = {
  id: string;
  name: string;
  description: string;
  curve: number[];
};

export const TRAFFIC_TEMPLATES: TrafficTemplate[] = [
  {
    id: "steady",
    name: "Steady business",
    description: "Consistent daytime usage",
    curve: [40, 35, 30, 25, 25, 30, 50, 80, 120, 150, 170, 180, 175, 165, 160, 170, 190, 210, 205, 180, 150, 110, 75, 55],
  },
  {
    id: "college",
    name: "College ERP",
    description: "Peak around lectures",
    curve: [20, 15, 10, 8, 8, 12, 25, 55, 90, 130, 160, 180, 140, 120, 150, 175, 190, 120, 80, 55, 40, 30, 25, 20],
  },
  {
    id: "commerce",
    name: "E-commerce",
    description: "Evening shopping surge",
    curve: [30, 25, 20, 20, 25, 35, 55, 75, 95, 110, 125, 130, 135, 140, 155, 180, 220, 280, 320, 300, 240, 180, 110, 60],
  },
  {
    id: "delivery",
    name: "Food delivery",
    description: "Lunch and dinner peaks",
    curve: [20, 15, 12, 10, 10, 15, 30, 55, 85, 110, 150, 220, 260, 200, 120, 100, 130, 210, 300, 340, 280, 180, 100, 45],
  },
  {
    id: "streaming",
    name: "Video streaming",
    description: "Strong evening demand",
    curve: [45, 40, 35, 30, 30, 35, 50, 70, 95, 120, 140, 160, 180, 200, 230, 260, 300, 380, 450, 420, 350, 250, 150, 80],
  },
];


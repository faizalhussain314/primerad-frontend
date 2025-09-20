export const expertVideoUrl = "https://player.vimeo.com/video/123456789"; // Replace with actual video URL

export interface ObservationSubsection {
  key: string;
  label: string;
}

export interface ObservationSection {
  key: string;
  label: string;
  subsections?: ObservationSubsection[];
}

export const kneeObservationSections: ObservationSection[] = [
  {
    key: "meniscus",
    label: "Meniscal Assessment",
    subsections: [
      {
        key: "medialMeniscus",
        label: "Medial Meniscus"
      },
      {
        key: "lateralMeniscus", 
        label: "Lateral Meniscus"
      }
    ]
  },
  {
    key: "cruciateLigaments",
    label: "Cruciate Ligaments",
    subsections: [
      {
        key: "acl",
        label: "Anterior Cruciate Ligament (ACL)"
      },
      {
        key: "pcl",
        label: "Posterior Cruciate Ligament (PCL)"
      }
    ]
  },
  {
    key: "collateralLigaments",
    label: "Collateral Ligaments",
    subsections: [
      {
        key: "mcl",
        label: "Medial Collateral Ligament (MCL)"
      },
      {
        key: "lcl",
        label: "Lateral Collateral Ligament (LCL)"
      }
    ]
  },
  {
    key: "cartilage",
    label: "Articular Cartilage Assessment"
  },
  {
    key: "boneMarrow",
    label: "Bone Marrow Changes"
  },
  {
    key: "jointEffusion",
    label: "Joint Effusion"
  },
  {
    key: "otherFindings",
    label: "Other Significant Findings"
  }
];

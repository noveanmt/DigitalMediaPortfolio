import React from 'react';
import {createRoot} from 'react-dom/client';
import Folder from './Folder.jsx';

const items = [
  {
    "title": "Image Editing",
    "description": "Composition, color correction, selective adjustments and visual hierarchy.",
    "tool": "Photo editing software",
    "techniques": [
      "Curves and color balance",
      "Selective masking",
      "Cropping and composition"
    ]
  },
  {
    "title": "Graphic Design",
    "description": "Procreate, Adobe Illustrator, vector artwork and personal identity.",
    "tool": "Procreate \u00b7 Illustrator",
    "techniques": [
      "Sketching and tracing",
      "Vector illustration",
      "Personal branding"
    ]
  },
  {
    "title": "3D Design",
    "description": "Blender, mesh modeling, materials, lighting and rendering.",
    "tool": "Blender",
    "techniques": [
      "Mesh modeling",
      "Materials and lighting",
      "Camera and rendering"
    ]
  },
  {
    "title": "Motion Graphics",
    "description": "Adobe After Effects, masking, keyframes, path animation and easing.",
    "tool": "After Effects",
    "techniques": [
      "Opacity keyframes",
      "Trim Paths and track mattes",
      "Easy Ease transitions"
    ]
  },
  {
    "title": "Data Storytelling",
    "description": "Microsoft Power BI, visual analysis, metrics and infographic design.",
    "tool": "Power BI Desktop",
    "techniques": [
      "KPI cards",
      "Column and donut charts",
      "Visual hierarchy"
    ]
  },
  {
    "title": "Generative AI",
    "description": "Prompt engineering, art direction, output evaluation, visual consistency and responsible AI use.",
    "tool": "Generative AI",
    "techniques": [
      "Prompt specificity",
      "Visual consistency",
      "Ethical evaluation"
    ]
  }
];

function SkillDocument({item, index}) {
  return (
    <article className="skill-document">
      <h3>{item.title}</h3>
      <span className="skill-document-tool">{item.tool}</span>
      <p>{item.description}</p>
      <span className="skill-document-label">TECHNIQUES</span>
      {item.techniques.map((technique) => (
        <span className="skill-document-technique" key={technique}>{technique}</span>
      ))}
    </article>
  );
}

function folderSize() {
  return Math.min(1.65, Math.max(0.65, (window.innerWidth - 48) / 370));
}

function SkillsFolder() {
  const [size, setSize] = React.useState(folderSize);
  React.useEffect(() => {
    const resize = () => setSize(folderSize());
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  return (
    <Folder
      mode="book"
      variant="glass"
      color="#f02b91"
      paperColor="#fff4f8"
      label="Skills & Tools"
      theme="dark"
      layout="spread"
      size={size}
      frost={0.25}
      tilt={0.5}
      draggable={false}
      zoomOnClick
    >
      {items.map((item, index) => (
        <SkillDocument key={item.title} item={item} index={index} />
      ))}
    </Folder>
  );
}

createRoot(document.getElementById('folder-root')).render(<SkillsFolder />);

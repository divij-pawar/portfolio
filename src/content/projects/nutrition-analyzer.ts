import type { ProjectEntry } from '../../types';

const project: ProjectEntry = {
  order: 90,
  title: "Nutrition Analyzer: Food Label Classification",
  shortTitle: "Nutrition Analyzer",
  category: "Machine learning",
  description: "LoRA fine-tuned BERT that tags food products across 16 labels at 0.967 test macro-F1, plus a flan-t5 model that writes health descriptions.",
  fullDescription: "A 2025 UMass Lowell course project. I fine-tuned BERT-base with LoRA to classify food products against 16 tags (allergens, vegan, nutrient flags, unhealthy) across about 60,000 Open Food Facts products (48k train, 6k validation, 6k test). A second model, flan-t5-small, generates health descriptions from template-based targets.",
  results: [
    "Per-label thresholds tuned on the validation set reached 0.967 test macro-F1.",
    "The weakest labels were fish and shellfish (F1 around 0.83 to 0.86), mostly from false positives.",
    "The description model reached ROUGE-L 91.5 with 100% allergen-fact accuracy on 500 test items.",
  ],
  stack: [
    "PyTorch",
    "Hugging Face Transformers",
    "PEFT / LoRA",
    "scikit-learn",
    "Open Food Facts",
  ],
  github: "https://github.com/divij-pawar/nutr-analysis",
};

export default project;

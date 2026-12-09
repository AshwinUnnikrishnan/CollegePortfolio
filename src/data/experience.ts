export const usaaWork = [
  {
    title: 'Agent frameworks',
    detail: 'Built a reusable MCP and tool-calling framework with Gemini, LangChain, and LangGraph. A paid-search pilot saved about 50% of the time spent on search-query and competitor-report workflows.',
  },
  {
    title: 'Call summarization',
    detail: 'Led a call summarization workflow processing about 250,000 transcripts per day. Built LLM-as-a-judge monitoring to score quality and catch malformed outputs early.',
  },
  {
    title: 'Document intelligence',
    detail: 'Designed a claims document classification and extraction system that reduced LLM calls by about 94%. Built a human review tool with Streamlit and AWS Textract.',
  },
];

export const experience = [
  {
    company: 'USAA',
    role: 'Data Scientist I',
    period: 'June 2024 – Present',
    location: 'San Antonio, TX',
    tags: 'Agentic AI · LLM evaluation · Snowflake · AI governance',
    highlights: [
      'Architected a reusable agentic AI and MCP framework for EagleGPT with Gemini, LangChain, LangGraph, and function calling. The paid-search pilot saved about 50% of the time spent on search-query and competitor-report workflows and about 90% in one tested forecasting scenario.',
      'Built a Talk-to-Your-Data framework with Snowflake Intelligence. Turned metadata from Alation, wikis, and Snowflake into business-aligned data products and semantic models, enabling natural-language analytics. Ran user acceptance tests and validated agent responses.',
      'Architected multi-stage claims document classification and extraction. A custom algorithm using stride, backtracking, and binary search reduced LLM calls by about 94%. Built a human-in-the-loop copilot with Streamlit and AWS Textract bounding boxes, achieving 89% settlement-demand accuracy on 51% of pages with 30% lower cost.',
      'Led enterprise-wide call summarization with Google Cloud models, processing around 250,000 transcripts per day. Built LLM-as-a-judge monitoring for accuracy, relevance, consistency, and conciseness to detect malformed outputs early.',
      'Built a vendor- and model-agnostic Search & Answer evaluation framework using LLM-as-a-judge and automated silver dataset generation. Its configuration supports benchmarking across models, vendors, and use cases.',
      'Built the LifeCo Transcript Intelligence evaluation framework using call transcripts, domain-specific questions, context, and expected answers. Tracked prompts, model parameters, and metadata so evaluations could be reproduced.',
      'Built the Glassbox Member Insights pipeline to identify friction in digital interactions. Used Google Cloud LLMs, vector embeddings, and HDBSCAN clustering to generate themes and prioritize recurring member issues.',
      'Built a first notice of loss (FNOL) validation framework that compared LLM-generated forms with agent-entered forms using transcripts and audio as ground truth. Added stability and regression tests for response consistency and prototyped conversational AI with Dialogflow CX.',
      'Automated production monitoring with scheduled Domino jobs. Supported AI governance and Model Risk Management by partnering with Engineering, Legal, and Compliance on risk documentation, production rollout, and operational handoff.',
      'Designed configuration-driven monitoring with business stakeholders to support evolving quality requirements. Transferred ownership to Model Operations for enterprise maintenance and enhancements.',
      'Built monitoring dashboards that tracked search behavior, click-throughs, and user feedback to quantify response usefulness and ranking quality for Model Risk Management and GenAI governance.',
      'Architected an AI intake and governance workflow that standardized business use-case submission, technical requirements, risk reviews, approval decisions, and implementation readiness.',
    ],
  },
  {
    company: 'Abecedarian',
    role: 'Machine Learning Engineer',
    period: 'March 2024 – June 2024',
    location: 'Boston, MA',
    tags: 'RAG · Google PaLM · Pinecone',
    highlights: [
      'Built a RAG-based conversational AI instructor with Google PaLM and Pinecone, using document chunking, embeddings, and semantic search. Reduced response time by 90% and added guardrails to mitigate hallucinations.',
      'Used chain-of-thought, tree-of-thought, and chain-of-density prompting to improve response quality and consistency.',
    ],
  },
  {
    company: 'Greenstand',
    role: 'Machine Learning Engineer',
    period: 'March 2024 – June 2024',
    location: 'Boston, MA',
    tags: 'Computer vision · CVAT · AWS',
    highlights: [
      'Built a semi-automated multimodal image-annotation pipeline for object detection and segmentation, integrating CVAT, AWS S3, and Lambda. Reduced annotation time from 20 hours to one hour.',
      'Contributed to the open-source Grounding DINO project by extending zero-shot object detection functionality.',
      'Applied transfer learning with DeepLabV3+ and MobileNetV3 and achieved 0.79 IoU for plant image segmentation.',
    ],
  },
  {
    company: 'Raysecur',
    role: 'Machine Learning Engineer Intern',
    period: 'January 2023 – August 2023',
    location: 'Boston, MA',
    tags: 'Computer vision · Airflow · SageMaker · MLflow',
    highlights: [
      'Fine-tuned MobileNetV3 with cross-validation for abnormal-item detection in terahertz images, achieving 97% accuracy and 0.95 recall. Explored quantization-aware training.',
      'Improved abnormal-item detection accuracy by 12% through exploratory and statistical analysis of pixel-intensity distributions. Tracked experiments and models with AWS SageMaker and MLflow.',
      'Trained YOLOv7 for address detection in physical mail, achieving 0.80 mAP, and integrated EasyOCR to extract text.',
      'Orchestrated an Apache Airflow pipeline to integrate images from multiple sources, reducing data maintenance time by 30%.',
      'Designed a C++ drift-detection system that used statistical analysis to monitor post-deployment pixel-intensity shifts.',
      'Built a RAG-based onboarding assistant with Hugging Face and LangChain that retrieved information from product manuals.',
    ],
  },
  {
    company: 'Qualcomm',
    role: 'Senior Software Engineer',
    period: 'July 2017 – February 2021',
    location: 'Hyderabad, India',
    tags: 'Python · Test automation · ETL · NLP',
    highlights: [
      'Led a seven-person team developing automation frameworks and ETL pipelines. Applied advanced analytics to historical test data and integrated machine learning into engineering applications.',
      'Built an NLP chatbot module with named entity recognition, TF-IDF, and Naive Bayes. Cleaned historical data, engineered features, and validated the user experience through A/B testing. Reduced query time from two minutes to ten seconds.',
      'Architected an IoT chipset test automation framework with a custom Python parser. Turned low-level commands into reusable one-click test workflows and reduced testing time by 25%.',
      'Prototyped reinforcement learning-based self-healing mobile UI tests. Analyzed failed test flows and changed UI elements to explore alternate execution paths, reducing manual intervention and increasing UI automation uptime by 85%.',
    ],
  },
  {
    company: 'National Institute of Technology Warangal',
    role: 'Research Assistant',
    period: 'July 2015 – June 2017',
    location: 'Warangal, India',
    tags: 'Data science · Machine learning',
    highlights: [],
  },
];

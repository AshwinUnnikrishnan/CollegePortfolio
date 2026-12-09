import type { ImageMetadata } from 'astro';
import stereo from '../assets/stereo.png';
import churn from '../assets/churn.png';
import social from '../assets/social.jpeg';
import imageSearch from '../assets/image.jpg';
import zillow from '../assets/zil.webp';
import stock from '../assets/stock.jpeg';

export const nutritionProject = {
  title: 'Sanji Meals (HomeKitchen)',
  description: 'Built and deployed a nutrition tracker with OCR-assisted data capture, structured imports, and daily and monthly analytics. Users can process extracted data with an external LLM and import the results into the app.',
  url: 'https://homekitchen-web.onrender.com/',
};

export const featuredApps = [
  nutritionProject,
  {
    title: 'Grand Rally',
    description: 'A pickleball tournament app for organizing events and following match results.',
    url: 'https://grand-rally-web.onrender.com/',
  },
  {
    title: 'Forge',
    description: 'A gym app for building workouts around available equipment, logging sets, and reviewing training history.',
    url: 'https://forge-p98l.onrender.com/index.html',
  },
];

export interface Project {
  title: string;
  description: string;
  image: ImageMetadata;
  link?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    title: 'StereoVision',
    description:
      'Depth map data is used in a variety of applications, including object avoidance, 3D reconstruction, localization, and more.',
    image: stereo,
    link: 'https://github.com/AshwinUnnikrishnan/StereoVision',
    featured: true,
  },
  {
    title: 'Churn Prediction',
    description:
      'Performed exploratory data analysis on hotel reservation and bank customer data to identify root causes of customer churn (explainable) and built models to predict churn.',
    image: churn,
    link: 'https://github.com/AshwinUnnikrishnan/ChurnPrediction',
    featured: true,
  },
  {
    title: 'Connectify',
    description:
      'Built a recommender system to connect users through similar interests in activities.',
    image: social,
    link: 'https://github.com/AshwinUnnikrishnan/Connectify',
  },
  {
    title: 'Lightweight Image Search',
    description:
      'Built a lightweight image search in C++ using custom filters to extract features for matching.',
    image: imageSearch,
    link: 'https://github.com/AshwinUnnikrishnan/Pattern-Recognition-and-Computer-Vision-CS533-/tree/main/Project%202%20Content-based%20Image%20Retrieval',
  },
  {
    title: 'ETL Pipeline Zillow API',
    description:
      'Built a pipeline to visualize daily changes in California housing prices using AWS services.',
    image: zillow,
  },
  {
    title: 'Stock Market Portfolio Management',
    description:
      'Designed a Java MVC application for managing stock portfolios, adding/deleting stocks, and real-time trading.',
    image: stock,
  },
];

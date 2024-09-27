import { type Timestamp } from "firebase/firestore"; // Import the necessary Firebase module

export interface IMovie {
  title: string;
  id?: string;
  avgRating?: string;
  year: string;
  genre?: string;
  director?: string;
  actors?: string;
  plot?: string;
  ratings?: { Value: string; Source: string }[];
  creator?: string;
  created: Timestamp | { seconds: number }; // Update the type to use the imported Firebase module
  poster?: string;
}

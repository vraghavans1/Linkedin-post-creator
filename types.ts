export interface ScheduledPost {
  id: number;
  content: string;
  date: Date;
  sources?: {
    uri: string;
    title: string;
  }[];
}

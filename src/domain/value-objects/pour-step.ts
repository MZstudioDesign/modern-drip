export interface PourStep {
  amount: number;
  cumulative: number;
  isBloom: boolean;
  waitSeconds: number;
  instruction: string;
}

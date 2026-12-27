export function calculateBreakEven(onPremiseMonthlyCost: number, cloudMonthlyCost: number) {
  if (cloudMonthlyCost <= 0) return null;
  if (onPremiseMonthlyCost <= cloudMonthlyCost) return 1;
  return null;
}

export const EQUIPMENT_ITEMS = [
  "dripper",
  "kettle",
  "scale",
  "thermometer",
  "none",
] as const;

export type EquipmentItem = (typeof EQUIPMENT_ITEMS)[number];

export const EQUIPMENT_LABELS: Record<EquipmentItem, { name: string; description: string; emoji: string }> = {
  dripper: {
    name: "드리퍼와 머그컵",
    description: "가장 기본 세트",
    emoji: "🫖",
  },
  kettle: {
    name: "드립용 주전자",
    description: "입구가 얇은 주전자",
    emoji: "🫖",
  },
  scale: {
    name: "커피용 저울",
    description: "그램 수를 잴 수 있음",
    emoji: "⚖️",
  },
  thermometer: {
    name: "온도계",
    description: "물 온도를 잴 수 있음",
    emoji: "🌡️",
  },
  none: {
    name: "아무것도 없어요",
    description: "처음이에요",
    emoji: "🙋‍♂️",
  },
};

export type DripperType = "v60" | "flat" | "unknown";

export const DRIPPER_LABELS: Record<DripperType, { name: string; description: string }> = {
  v60: {
    name: "밑이 뾰족한 모양",
    description: "하리오 V60 등",
  },
  flat: {
    name: "밑이 평평한 모양",
    description: "칼리타 등",
  },
  unknown: {
    name: "잘 모르겠어요",
    description: "기본 레시피로 시작",
  },
};

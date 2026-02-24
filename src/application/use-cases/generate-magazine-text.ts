import type { TasteDirection } from "@/domain/value-objects/taste-direction";

const MAGAZINE_TEXTS: Record<TasteDirection, string[]> = {
  bright: [
    "화사한 꽃향기와 기분 좋은 베리류의 산미가\n피어오르는 중입니다.",
    "산뜻한 향미를 선명하게 끌어내기 위해\n높은 온도로 천천히 향을 여는 시간.",
    "지금 뿜어져 나오는 달콤한 아로마에만\n온전히 집중해 보세요.",
  ],
  sweet: [
    "부드러운 카라멜과 고소한 견과류 향이\n은은하게 퍼지는 중입니다.",
    "단맛과 향의 완벽한 밸런스를 위해\n차분하게 추출을 진행 중입니다.",
    "포근한 단맛이 코끝을 맴도는 순간,\n잠시 음악과 함께 기다려주세요.",
  ],
  bold: [
    "묵직한 다크 초콜릿의 깊은 향이\n진득하게 깔리는 중입니다.",
    "거친 쓴맛이 녹아 나오지 않도록\n낮은 온도로 빠르게 핵심만 뽑아냅니다.",
    "깊고 묵직한 바디감을 온전히 느껴보세요.",
  ],
};

export function generateMagazineText(tasteDirection: TasteDirection): string {
  const texts = MAGAZINE_TEXTS[tasteDirection];
  return texts.join("\n\n");
}

export function getMagazineLines(tasteDirection: TasteDirection): string[] {
  return MAGAZINE_TEXTS[tasteDirection];
}

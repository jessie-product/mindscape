export type ThoughtNode = {
  id: string
  title: {
    zh: string
    en: string
  }
  category: 'Relationship' | 'Work' | 'Self' | 'Family'
  mood: 'Heavy' | 'Uncertain' | 'Hopeful'
  summary: {
    zh: string
    en: string
  }
  detail: {
    zh: string
    en: string
  }
  prompts: {
    zh: string[]
    en: string[]
  }
  x: number
  y: number
  z: number
  updatedAt: string
}

export const thoughtNodes: ThoughtNode[] = [
  {
    id: 't1',
    title: {
      zh: '和另一半的感情狀態',
      en: 'Relationship Status with My Partner',
    },
    category: 'Relationship',
    mood: 'Uncertain',
    summary: {
      zh: '在靠近與保留空間之間搖擺，想釐清彼此期待。',
      en: 'I am torn between closeness and space, and want to clarify expectations.',
    },
    detail: {
      zh: '最近對話增加了，但我仍會擔心自己是不是在關係裡失去節奏。我想確認的是：我們要怎麼在親密與獨立之間找到新的平衡。',
      en: 'Our conversations have increased, but I still worry about losing my own rhythm in this relationship. I want to find a healthier balance between intimacy and independence.',
    },
    prompts: {
      zh: ['我真正害怕失去的是什麼？', '哪些互動讓我感到被理解？', '我可以先做的一個小改變是什麼？'],
      en: ['What am I truly afraid of losing?', 'Which interactions make me feel understood?', 'What is one small change I can start with?'],
    },
    x: -0.42,
    y: 0.35,
    z: 0.5,
    updatedAt: 'May 22, 2026',
  },
  {
    id: 't2',
    title: {
      zh: '對於工作的感受',
      en: 'How I Feel About Work',
    },
    category: 'Work',
    mood: 'Heavy',
    summary: {
      zh: '產出穩定但熱情下降，可能是長期壓力與意義感落差。',
      en: 'My output is stable, but motivation is dropping due to stress and meaning gaps.',
    },
    detail: {
      zh: '工作執行面還行，但我對「為什麼做」的感受變淡了。也許不是能力問題，而是目標與價值連結變弱，需要重新定義下一階段的職涯主題。',
      en: 'Execution is still fine, but my sense of purpose has faded. This may not be a capability issue, but a weaker link between goals and values that needs reframing.',
    },
    prompts: {
      zh: ['哪件事最消耗我？', '什麼任務讓我仍有能量？', '三個月後我想變成什麼樣的工作狀態？'],
      en: ['What drains me the most?', 'Which tasks still give me energy?', 'What work state do I want in three months?'],
    },
    x: 0.55,
    y: -0.1,
    z: 0.38,
    updatedAt: 'May 21, 2026',
  },
  {
    id: 't3',
    title: {
      zh: '是否該搬離現在的城市',
      en: 'Should I Move Out of My Current City?',
    },
    category: 'Self',
    mood: 'Hopeful',
    summary: {
      zh: '想追求更安靜的生活節奏，但怕社交支持減弱。',
      en: 'I want a calmer rhythm, but worry about losing social support.',
    },
    detail: {
      zh: '我想要更長的專注時間和更低噪音的日常，搬家似乎可行，但也擔心遠離朋友網絡。這不是單純地點選擇，而是生活方式的重排。',
      en: 'I want longer focus time and lower daily noise. Moving seems possible, but I worry about distance from friends. This is more than location; it is a lifestyle redesign.',
    },
    prompts: {
      zh: ['我想留下的城市資源有哪些？', '如果先短住一個月會看到什麼訊號？', '最壞情況是否可逆？'],
      en: ['Which city resources do I want to keep?', 'What signals might appear if I test one month first?', 'Is the worst-case scenario reversible?'],
    },
    x: -0.2,
    y: -0.45,
    z: -0.35,
    updatedAt: 'May 19, 2026',
  },
  {
    id: 't4',
    title: {
      zh: '和家人的界線與責任',
      en: 'Boundaries and Responsibilities with Family',
    },
    category: 'Family',
    mood: 'Uncertain',
    summary: {
      zh: '想更支持家人，也想保有自己的時間與心理空間。',
      en: 'I want to support family more while protecting my own time and headspace.',
    },
    detail: {
      zh: '我常在「應該多做一點」和「我也需要被照顧」之間拉扯。下一步不是二選一，而是建立更清楚的分工與可持續的支持方式。',
      en: 'I am often pulled between doing more and needing care myself. The next step is not either-or, but clearer boundaries and a sustainable support structure.',
    },
    prompts: {
      zh: ['哪些責任其實可以重新分配？', '我有哪些界線被忽略了？', '我可以如何說出需求而不帶防禦？'],
      en: ['Which responsibilities can be redistributed?', 'What boundaries of mine are being overlooked?', 'How can I express needs without defensiveness?'],
    },
    x: 0.3,
    y: 0.5,
    z: -0.2,
    updatedAt: 'May 18, 2026',
  },
  {
    id: 't5',
    title: {
      zh: '要不要開始新的副專案',
      en: 'Should I Start a New Side Project?',
    },
    category: 'Work',
    mood: 'Hopeful',
    summary: {
      zh: '有創作衝動，但擔心分散主線與休息品質。',
      en: 'I feel creative momentum, but worry it may dilute my main track and recovery.',
    },
    detail: {
      zh: '我想做一個更貼近內在興趣的 side project。核心問題不是能不能做，而是它是否與現階段主目標一致，且不犧牲恢復力。',
      en: 'I want a side project aligned with my inner interests. The core question is not whether I can do it, but whether it aligns with current goals without sacrificing recovery.',
    },
    prompts: {
      zh: ['這個專案真正服務哪個長期目標？', '投入上限應該是多少？', '一週最小可行前進步驟是什麼？'],
      en: ['Which long-term goal does this actually serve?', 'What should the effort cap be?', 'What is the smallest viable weekly step?'],
    },
    x: 0.1,
    y: 0.08,
    z: 0.72,
    updatedAt: 'May 17, 2026',
  },
]

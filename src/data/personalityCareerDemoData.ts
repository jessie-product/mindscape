export const personalityCareerDemoData = {
  id: 'personality-to-career-fit-path',
  title: '從個性特質到適合工作方向',
  description:
    '這條思考路徑整理了使用者如何從自己的個性、工作偏好、過去經驗與能力優勢，逐步推導出相對適合的職位方向，例如 Product、PM、AM、Customer Success、Strategy、BD 與 Behavioral / Human-centered 相關角色。',
  createdAt: '2026-05-22',
  sourceType: 'conversation_analysis',
  sourceDescription:
    'Based on previous conversations about personality, strengths, UX/product design background, Apple retail experience, cross-functional collaboration, and suitable career paths.',

  tagCategoryMap: {
    個性特質: 'topic',
    職涯探索: 'topic',
    工作適配: 'topic',
    設計背景: 'topic',
    Product: 'topic',
    PM: 'topic',
    AM: 'topic',
    BD: 'topic',
    Strategy: 'topic',
    'Customer Success': 'topic',
    'Behavioral Insights': 'topic',
    'Human Factors': 'topic',
    'AI Experience': 'topic',

    溝通: 'strength',
    同理心: 'strength',
    觀察力: 'strength',
    跨部門協作: 'strength',
    需求理解: 'strength',
    策略思考: 'strength',
    使用者洞察: 'strength',
    問題定義: 'strength',
    專案管理: 'strength',
    商業感: 'strength',
    快速學習: 'strength',
    適應力: 'strength',

    人際互動: 'preference',
    快節奏環境: 'preference',
    國際工作: 'preference',
    客戶需求: 'preference',
    產品方向: 'preference',
    商業導向: 'preference',
    不想純執行: 'preference',
    社會影響力: 'preference',

    焦慮: 'emotion',
    不確定: 'emotion',
    期待: 'emotion',
    清晰: 'emotion',
    拉扯: 'emotion',
    安全感: 'emotion',
    自信: 'emotion',

    自我覺察: 'thinking',
    比較: 'thinking',
    內在衝突: 'thinking',
    關鍵轉折: 'thinking',
    決策: 'thinking',
    重新評估: 'thinking',
    職涯定位: 'thinking',
    角色轉譯: 'thinking',

    履歷: 'action',
    作品集: 'action',
    LinkedIn: 'action',
    求職策略: 'action',
    面試準備: 'action',
    技能補強: 'action',
  },

  categoryStyles: {
    topic: {
      label: '主題',
      color: '#8B5CF6',
      backgroundColor: 'rgba(139, 92, 246, 0.16)',
      borderColor: 'rgba(139, 92, 246, 0.45)',
    },
    strength: {
      label: '能力優勢',
      color: '#38BDF8',
      backgroundColor: 'rgba(56, 189, 248, 0.16)',
      borderColor: 'rgba(56, 189, 248, 0.45)',
    },
    preference: {
      label: '工作偏好',
      color: '#34D399',
      backgroundColor: 'rgba(52, 211, 153, 0.16)',
      borderColor: 'rgba(52, 211, 153, 0.45)',
    },
    emotion: {
      label: '情緒',
      color: '#F472B6',
      backgroundColor: 'rgba(244, 114, 182, 0.16)',
      borderColor: 'rgba(244, 114, 182, 0.45)',
    },
    thinking: {
      label: '思考模式',
      color: '#2DD4BF',
      backgroundColor: 'rgba(45, 212, 191, 0.16)',
      borderColor: 'rgba(45, 212, 191, 0.45)',
    },
    action: {
      label: '行動',
      color: '#06B6D4',
      backgroundColor: 'rgba(6, 182, 212, 0.16)',
      borderColor: 'rgba(6, 182, 212, 0.45)',
    },
  },

  nodes: [
    {
      id: 'pc-node-01',
      stage: 'trigger',
      stageLabel: '觸發情境',
      title: '開始思考自己的個性到底適合什麼工作',
      summary:
        '使用者意識到自己不只是想找一份工作，而是想找到能發揮個性、能力與長期職涯價值的方向。',
      detail:
        '這條路徑的起點不是單純看職缺，而是回到使用者本身：什麼樣的工作會讓她有動力？什麼樣的角色能結合她的設計背景、溝通能力、觀察力與對人的興趣？',
      tags: ['個性特質', '職涯探索', '工作適配', '自我覺察'],
      emotions: ['不確定', '期待'],
      importance: 5,
      suggestedQuestion:
        '我是在尋找一個 title，還是在尋找一種更適合自己的工作型態？',
      position: { x: 120, y: 260 },
    },
    {
      id: 'pc-node-02',
      stage: 'initial_appraisal',
      stageLabel: '初始判斷',
      title: '我是一個喜歡和人互動、也容易建立連結的人',
      summary:
        '使用者描述自己外向、開朗、喜歡和不同背景的人相處，也擅長觀察對方需求並調整溝通方式。',
      detail:
        '這個節點代表最明顯的個性線索。使用者不是只適合獨立完成設計任務，也適合需要理解人、溝通、建立信任、引導對話與協調不同需求的角色。',
      tags: ['個性特質', '人際互動', '溝通', '同理心', '觀察力'],
      emotions: ['自信', '清晰'],
      importance: 5,
      suggestedQuestion:
        '哪些工作場景最能讓我的人際互動能力變成職場價值？',
      position: { x: 320, y: 180 },
    },
    {
      id: 'pc-node-03',
      stage: 'emotional_response',
      stageLabel: '情緒反應',
      title: '不想被限制在只做畫面與反覆修改的角色',
      summary:
        '使用者對純執行型設計有些卡住，覺得自己應該能參與更多產品、策略、需求判斷與跨部門溝通。',
      detail:
        '這個情緒不是討厭設計，而是覺得自己的能力沒有被完整使用。她希望工作不只是完成視覺，也能影響方向、理解問題、整合意見並推動結果。',
      tags: ['不想純執行', '設計背景', '產品方向', '策略思考'],
      emotions: ['拉扯', '不確定'],
      importance: 5,
      suggestedQuestion:
        '我對目前工作型態的不滿，背後其實指向哪一種更高層次的需求？',
      position: { x: 520, y: 260 },
    },
    {
      id: 'pc-node-04',
      stage: 'core_concern',
      stageLabel: '核心擔憂',
      title: '擔心如果只定位成 UX / UI，未來會不夠有差異化',
      summary:
        '使用者擔心 UX 市場競爭高，也擔心自己如果只被看成畫介面的設計師，會限制未來發展。',
      detail:
        '這裡的核心擔憂是職涯定位問題。她希望保留設計背景，但不希望被單一職能框住，而是能把設計轉化成產品、商業、策略或客戶需求理解上的優勢。',
      tags: ['職涯定位', '設計背景', 'Product', 'Strategy', '安全感'],
      emotions: ['焦慮', '不確定'],
      importance: 5,
      suggestedQuestion:
        '我如何把 UX 背景包裝成更廣義的產品與商業能力？',
      position: { x: 720, y: 180 },
    },
    {
      id: 'pc-node-05',
      stage: 'meaning_making',
      stageLabel: '意義詮釋',
      title: '我的核心價值是理解人，並把需求轉換成可執行的解法',
      summary:
        '使用者逐漸整理出自己的底層能力：觀察需求、理解使用者、與不同人溝通，並把模糊問題轉成具體方案。',
      detail:
        '這個節點是能力轉譯的開始。無論在 UX、Apple retail、freelance、跨部門專案或過去品牌公司經驗中，她反覆展現的能力都是理解人、整理需求、溝通協調與推動解決方案。',
      tags: ['需求理解', '使用者洞察', '問題定義', '溝通', '角色轉譯'],
      emotions: ['清晰', '自信'],
      importance: 5,
      suggestedQuestion:
        '我過去哪些案例最能證明自己能把人的需求轉成產品或服務解法？',
      position: { x: 920, y: 260 },
    },
    {
      id: 'pc-node-06',
      stage: 'reflection',
      stageLabel: '能力盤點',
      title: '我的優勢橫跨設計、溝通、協調與快速適應',
      summary:
        '使用者的優勢包含 UI/UX、產品設計、跨部門協作、專案管理、客戶溝通、快速理解需求與在快節奏環境中調整。',
      detail:
        '這裡把個性與經驗整合成能力組合。她不是單點技能型人才，而是能在不同角色、不同部門、不同客戶需求之間快速理解情境並找到推進方式的人。',
      tags: ['設計背景', '跨部門協作', '專案管理', '快速學習', '適應力'],
      emotions: ['清晰', '期待'],
      importance: 5,
      suggestedQuestion:
        '這些能力如果不放在 Designer title 下，還可以對應到哪些職位？',
      position: { x: 1120, y: 180 },
    },
    {
      id: 'pc-node-07',
      stage: 'alternative_evaluation',
      stageLabel: '角色比較',
      title: '開始比較 Product Designer、PM、AM、Customer Success、BD、Strategy',
      summary:
        '使用者開始比較不同職位，看哪些角色能同時發揮設計背景、人際互動、產品思維與商業導向。',
      detail:
        '這個階段不是單純找工作名稱，而是在比較每個角色是否符合她的個性、能力與長期目標。Product Designer 偏延續設計，PM 偏產品決策，AM / Customer Success 偏客戶需求與商業溝通，BD / Strategy 則更接近市場與成長。',
      tags: ['比較', 'Product', 'PM', 'AM', 'BD', 'Customer Success', 'Strategy'],
      emotions: ['期待', '猶豫'],
      importance: 5,
      suggestedQuestion:
        '哪一個角色最能同時滿足我想和人互動、理解需求、參與方向的需求？',
      position: { x: 1320, y: 260 },
    },
    {
      id: 'pc-node-08',
      stage: 'internal_conflict',
      stageLabel: '內在衝突',
      title: '設計職比較穩定延續，但商業與產品角色可能更符合我',
      summary:
        '使用者在延續原本設計背景與轉向產品、商業、客戶導向角色之間拉扯。',
      detail:
        '這個衝突來自轉換成本。繼續走設計比較直覺，也比較容易延續履歷；但她真正感興趣的工作型態可能更接近產品管理、策略、AM、Customer Success 或 BD 類角色。',
      tags: ['內在衝突', '設計背景', '商業導向', '產品方向', '安全感'],
      emotions: ['拉扯', '焦慮'],
      importance: 5,
      suggestedQuestion:
        '我是否可以先選擇一個 bridge role，而不是一次完全轉換跑道？',
      position: { x: 1520, y: 180 },
    },
    {
      id: 'pc-node-09',
      stage: 'turning_point',
      stageLabel: '關鍵轉折',
      title: '適合我的不是純銷售，也不是純設計，而是產品導向的溝通型角色',
      summary:
        '使用者逐漸發現自己最適合的不是每天 cold call 的 BD，也不是只做視覺執行，而是能理解需求、轉譯價值、協調解法的角色。',
      detail:
        '這是整條路徑的關鍵轉折。她適合的是把設計思維、使用者洞察與人際溝通結合起來的工作，例如產品導向 BD、AM、Customer Success、PM 或策略型 Product Designer。',
      tags: ['關鍵轉折', '角色轉譯', 'AM', 'Customer Success', 'PM', 'Product'],
      emotions: ['清晰', '期待'],
      importance: 5,
      suggestedQuestion:
        '哪些職缺描述會出現『理解客戶需求、跨部門協作、產品解法』這些關鍵字？',
      position: { x: 1720, y: 260 },
    },
    {
      id: 'pc-node-10',
      stage: 'tentative_decision',
      stageLabel: '暫定方向',
      title: '第一層適合方向：Product / PM / Strategy 型角色',
      summary:
        '使用者適合往 Product Designer（偏策略）、Product Manager、Product Strategy 或 Innovation Strategy 類角色發展。',
      detail:
        '這類角色能延續她的設計與產品背景，同時增加策略、研究、需求判斷與跨部門決策的比例。對未來申請 HCI、Human Factors 或 Technology Management 也能形成一致敘事。',
      tags: ['決策', 'Product', 'PM', 'Strategy', '產品方向'],
      emotions: ['期待', '清晰'],
      importance: 5,
      suggestedQuestion:
        '我的作品集如何從 UI 展示轉成 product thinking 展示？',
      position: { x: 1920, y: 120 },
    },
    {
      id: 'pc-node-11',
      stage: 'tentative_decision',
      stageLabel: '暫定方向',
      title: '第二層適合方向：AM / Customer Success / 產品導向 BD',
      summary:
        '使用者也適合需要理解客戶需求、建立關係、協調內部資源並提出解方的角色。',
      detail:
        '這類角色特別能發揮她喜歡與人互動、快速建立關係、理解不同需求並轉譯成具體方案的能力。但比較適合產品導向或策略型，而不是高壓冷開發為主的純銷售。',
      tags: ['決策', 'AM', 'Customer Success', 'BD', '客戶需求', '溝通'],
      emotions: ['期待', '安全感'],
      importance: 5,
      suggestedQuestion:
        '哪些產業的 AM / Customer Success 能讓我保留產品與設計優勢？',
      position: { x: 1920, y: 300 },
    },
    {
      id: 'pc-node-12',
      stage: 'tentative_decision',
      stageLabel: '暫定方向',
      title: '第三層適合方向：Behavioral / Human-centered / AI Experience',
      summary:
        '使用者若結合心理學、人因、HCI 或行為科學，可以往 Behavioral Product、Human Factors、AI Experience 等方向延伸。',
      detail:
        '這類角色較能建立未來差異化，尤其是在 AI 時代，理解人類行為、決策、信任、使用者心理與人機互動會變得更重要。它也能讓使用者從一般 UX 轉成更稀缺的人本產品角色。',
      tags: ['Behavioral Insights', 'Human Factors', 'AI Experience', 'HCI', '使用者洞察'],
      emotions: ['期待', '好奇'],
      importance: 4,
      suggestedQuestion:
        '我是否要用研究所或作品集，把自己定位成懂人類行為的產品人才？',
      position: { x: 1920, y: 480 },
    },
    {
      id: 'pc-node-13',
      stage: 'criteria_setting',
      stageLabel: '工作篩選標準',
      title: '建立判斷職缺是否適合自己的標準',
      summary:
        '使用者開始不只看 title，而是用工作內容、成長性、是否能發揮個性與未來轉職價值來判斷職缺。',
      detail:
        '同樣叫 PM、AM 或 BD，不同公司差異很大。因此需要建立篩選標準：是否有產品接觸、是否要跨部門、是否需要理解客戶需求、是否有策略參與、是否能累積海外或國際經驗。',
      tags: ['工作適配', '求職策略', '職涯定位', '系統思考'],
      emotions: ['清晰', '務實'],
      importance: 5,
      suggestedQuestion:
        '這份工作是在消耗我的個性，還是在放大我的優勢？',
      position: { x: 2140, y: 260 },
    },
    {
      id: 'pc-node-14',
      stage: 'criteria_factor',
      stageLabel: '考量因素',
      title: '是否需要大量理解人與需求',
      summary:
        '適合的工作應該能讓使用者發揮觀察力、同理心與需求理解，而不是只執行固定任務。',
      detail:
        '如果角色需要面對使用者、客戶、stakeholders 或跨部門對象，並把不同人的需求整理成清楚方向，就會更符合使用者的個性與能力。',
      tags: ['需求理解', '人際互動', '同理心', '觀察力', '客戶需求'],
      emotions: ['期待', '自信'],
      importance: 5,
      suggestedQuestion:
        '這份工作是否讓我有機會透過理解人來創造價值？',
      position: { x: 2360, y: 80 },
    },
    {
      id: 'pc-node-15',
      stage: 'criteria_factor',
      stageLabel: '考量因素',
      title: '是否能參與產品方向或策略判斷',
      summary:
        '使用者希望工作不要只停留在執行，而是能參與問題定義、方向判斷、產品定位或解方設計。',
      detail:
        '這個條件能幫助她過濾掉太純執行、太單一任務或沒有決策空間的工作。越能參與產品方向與策略討論，越符合她想轉向的長期方向。',
      tags: ['產品方向', '策略思考', '問題定義', '不想純執行'],
      emotions: ['期待', '清晰'],
      importance: 5,
      suggestedQuestion:
        '這個角色會讓我更靠近產品決策，還是只是換一種形式的執行？',
      position: { x: 2360, y: 220 },
    },
    {
      id: 'pc-node-16',
      stage: 'criteria_factor',
      stageLabel: '考量因素',
      title: '是否有跨部門協作與溝通轉譯空間',
      summary:
        '使用者適合擔任不同團隊之間的橋樑，把使用者、客戶、設計、工程或商業需求連接起來。',
      detail:
        '她過去在產品設計、freelance、多專案協調、品牌公司 PM、生產與供應商溝通中，都有把不同語言轉譯成共識的經驗。這可以成為她未來職涯差異化的一部分。',
      tags: ['跨部門協作', '溝通', '角色轉譯', '專案管理'],
      emotions: ['自信', '期待'],
      importance: 5,
      suggestedQuestion:
        '我的履歷是否有清楚呈現我能在不同團隊之間建立共識？',
      position: { x: 2360, y: 360 },
    },
    {
      id: 'pc-node-17',
      stage: 'criteria_factor',
      stageLabel: '考量因素',
      title: '是否能支撐國際工作或未來海外發展',
      summary:
        '使用者重視工作是否能為未來海外、國際公司、轉簽證或進一步求學鋪路。',
      detail:
        '這個條件與她的長期目標有關。她希望工作不是短期生存，而是能累積可轉移的經驗，幫助未來往加拿大、美國、歐洲或國際職涯移動。',
      tags: ['國際工作', '求職策略', '職涯定位', '安全感'],
      emotions: ['期待', '不確定'],
      importance: 4,
      suggestedQuestion:
        '這份工作能不能增加我未來進入海外市場的可信度？',
      position: { x: 2360, y: 500 },
    },
    {
      id: 'pc-node-18',
      stage: 'turning_point',
      stageLabel: '定位收斂',
      title: '把自己定位成 Human-centered Product & Business Talent',
      summary:
        '使用者的定位可以從單純 UX Designer，轉成具有人本洞察、產品思維、商業溝通與跨部門協作能力的人才。',
      detail:
        '這個定位能同時涵蓋她的設計背景、Apple retail 溝通經驗、freelance 多專案管理、產品設計能力與未來想往 PM / AM / Strategy / HCI / Behavioral 方向發展的目標。',
      tags: ['關鍵轉折', '職涯定位', 'Product', 'Business', '使用者洞察'],
      emotions: ['清晰', '自信'],
      importance: 5,
      suggestedQuestion:
        '我可以如何用一句話介紹自己，讓別人理解我不是只會做 UI？',
      position: { x: 2580, y: 260 },
    },
    {
      id: 'pc-node-19',
      stage: 'next_action',
      stageLabel: '下一步行動',
      title: '調整履歷與作品集，強化產品、溝通與商業價值',
      summary:
        '下一步是把過去經驗重新包裝，讓履歷和作品集不只呈現設計產出，也呈現需求洞察、決策過程、跨部門協作與成果。',
      detail:
        '例如 USPACE 可以強調產品流程與使用者需求；Apple 可以強調客戶洞察與溝通；freelance 可以強調多專案管理與客戶需求；品牌公司可以強調 PM、生產、供應商與硬體開發協調。',
      tags: ['履歷', '作品集', '求職策略', '面試準備', '角色轉譯'],
      emotions: ['有方向', '壓力'],
      importance: 5,
      suggestedQuestion:
        '我的每段經驗能不能都回答：我理解了什麼問題、協調了誰、創造了什麼價值？',
      position: { x: 2800, y: 180 },
    },
    {
      id: 'pc-node-20',
      stage: 'next_action',
      stageLabel: '下一步行動',
      title: '針對不同角色建立不同版本的求職敘事',
      summary:
        '使用者可以為 Product / PM、AM / Customer Success、Behavioral / HCI 各建立一套不同但一致的敘事。',
      detail:
        '同一份背景可以有不同版本：Product 版強調產品思維與 UX；AM / CS 版強調客戶需求與溝通；Behavioral / HCI 版強調使用者洞察、人類行為與研究興趣。核心一致，但重點不同。',
      tags: ['求職策略', 'LinkedIn', '履歷', '面試準備', '職涯定位'],
      emotions: ['清晰', '期待'],
      importance: 4,
      suggestedQuestion: '我現在最想優先測試哪一條求職敘事？',
      position: { x: 2800, y: 360 },
    },
    {
      id: 'pc-node-21',
      stage: 'reappraisal',
      stageLabel: '重新評估',
      title: '用實際投遞與面試回饋，持續修正適合自己的角色',
      summary:
        '這條路徑不是一次決定，而是透過投遞、面試、職缺研究與實際工作體驗，不斷驗證哪種角色最適合自己。',
      detail:
        'Mindscape 的價值在這裡：它不是要替使用者直接決定最終答案，而是讓使用者看見自己的個性、能力、偏好與現實條件如何逐漸收斂成更清楚的職涯定位。',
      tags: ['重新評估', '決策', '求職策略', '自我覺察'],
      emotions: ['開放', '穩定'],
      importance: 4,
      suggestedQuestion:
        '投遞與面試後，我對自己適合的角色有沒有更清楚或改變？',
      position: { x: 3020, y: 260 },
    },
  ],

  edges: [
    {
      id: 'pc-edge-01',
      source: 'pc-node-01',
      target: 'pc-node-02',
      relationship: 'leads_to',
      label: '從職涯疑問回到個性線索',
    },
    {
      id: 'pc-edge-02',
      source: 'pc-node-02',
      target: 'pc-node-03',
      relationship: 'reveals_tension',
      label: '個性與現有工作型態產生落差',
    },
    {
      id: 'pc-edge-03',
      source: 'pc-node-03',
      target: 'pc-node-04',
      relationship: 'reveals_concern',
      label: '不想純執行背後的職涯擔憂',
    },
    {
      id: 'pc-edge-04',
      source: 'pc-node-04',
      target: 'pc-node-05',
      relationship: 'leads_to_meaning',
      label: '重新理解自己的核心價值',
    },
    {
      id: 'pc-edge-05',
      source: 'pc-node-05',
      target: 'pc-node-06',
      relationship: 'deepens_self_understanding',
      label: '把個性轉成能力盤點',
    },
    {
      id: 'pc-edge-06',
      source: 'pc-node-06',
      target: 'pc-node-07',
      relationship: 'opens_options',
      label: '開始比較可能角色',
    },
    {
      id: 'pc-edge-07',
      source: 'pc-node-07',
      target: 'pc-node-08',
      relationship: 'creates_conflict',
      label: '延續設計與轉向新角色的拉扯',
    },
    {
      id: 'pc-edge-08',
      source: 'pc-node-08',
      target: 'pc-node-09',
      relationship: 'turning_point',
      label: '找到產品導向溝通型定位',
    },
    {
      id: 'pc-edge-09',
      source: 'pc-node-09',
      target: 'pc-node-10',
      relationship: 'supports_option',
      label: '推導出 Product / PM / Strategy 方向',
    },
    {
      id: 'pc-edge-10',
      source: 'pc-node-09',
      target: 'pc-node-11',
      relationship: 'supports_option',
      label: '推導出 AM / Customer Success / BD 方向',
    },
    {
      id: 'pc-edge-11',
      source: 'pc-node-09',
      target: 'pc-node-12',
      relationship: 'supports_option',
      label: '推導出 Behavioral / Human-centered 方向',
    },
    {
      id: 'pc-edge-12',
      source: 'pc-node-10',
      target: 'pc-node-13',
      relationship: 'sets_criteria',
      label: '用工作標準檢查適配度',
    },
    {
      id: 'pc-edge-13',
      source: 'pc-node-11',
      target: 'pc-node-13',
      relationship: 'sets_criteria',
      label: '用工作標準檢查適配度',
    },
    {
      id: 'pc-edge-14',
      source: 'pc-node-12',
      target: 'pc-node-13',
      relationship: 'sets_criteria',
      label: '用工作標準檢查適配度',
    },
    {
      id: 'pc-edge-15',
      source: 'pc-node-13',
      target: 'pc-node-14',
      relationship: 'has_factor',
      label: '需要理解人與需求',
    },
    {
      id: 'pc-edge-16',
      source: 'pc-node-13',
      target: 'pc-node-15',
      relationship: 'has_factor',
      label: '能參與產品或策略',
    },
    {
      id: 'pc-edge-17',
      source: 'pc-node-13',
      target: 'pc-node-16',
      relationship: 'has_factor',
      label: '有跨部門協作空間',
    },
    {
      id: 'pc-edge-18',
      source: 'pc-node-13',
      target: 'pc-node-17',
      relationship: 'has_factor',
      label: '支撐國際發展',
    },
    {
      id: 'pc-edge-19',
      source: 'pc-node-14',
      target: 'pc-node-18',
      relationship: 'converges_to_positioning',
      label: '收斂成人本產品商業定位',
    },
    {
      id: 'pc-edge-20',
      source: 'pc-node-15',
      target: 'pc-node-18',
      relationship: 'converges_to_positioning',
      label: '收斂成人本產品商業定位',
    },
    {
      id: 'pc-edge-21',
      source: 'pc-node-16',
      target: 'pc-node-18',
      relationship: 'converges_to_positioning',
      label: '收斂成人本產品商業定位',
    },
    {
      id: 'pc-edge-22',
      source: 'pc-node-17',
      target: 'pc-node-18',
      relationship: 'converges_to_positioning',
      label: '收斂成人本產品商業定位',
    },
    {
      id: 'pc-edge-23',
      source: 'pc-node-18',
      target: 'pc-node-19',
      relationship: 'leads_to_action',
      label: '轉換成履歷與作品集策略',
    },
    {
      id: 'pc-edge-24',
      source: 'pc-node-19',
      target: 'pc-node-20',
      relationship: 'leads_to_action',
      label: '建立不同求職敘事',
    },
    {
      id: 'pc-edge-25',
      source: 'pc-node-20',
      target: 'pc-node-21',
      relationship: 'reappraisal',
      label: '用市場回饋修正定位',
    },
  ],
}

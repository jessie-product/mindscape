export const mindscapeDemoData = {
  id: 'career-to-grad-school-path',
  title: '從職涯興趣探索到研究所選擇',
  description:
    '這條思考路徑整理了使用者從不確定自己是否要繼續走純 UI/UX 設計，到逐漸釐清職涯興趣，並進一步推導出適合申請的研究所方向與選校條件的過程。',
  createdAt: '2026-05-22',
  sourceType: 'conversation_analysis',
  sourceDescription:
    'Based on previous conversations about career direction, HCI, technology management, and graduate school planning.',

  tagCategoryMap: {
    職涯探索: 'topic',
    自我定位: 'topic',
    設計背景: 'topic',
    未來規劃: 'topic',
    職涯方向: 'topic',
    UIUX: 'topic',
    研究所: 'topic',
    選校: 'topic',
    HCI: 'topic',
    'Technology Management': 'topic',
    'Innovation Management': 'topic',
    Product: 'topic',
    PM: 'topic',
    AM: 'topic',
    Strategy: 'topic',
    Business: 'topic',

    財務: 'factor',
    預算: 'factor',
    學費: 'factor',
    生活費: 'factor',
    投資報酬率: 'factor',
    地理位置: 'factor',
    城市規模: 'factor',
    偏遠: 'factor',
    生活機能: 'factor',
    產業資源: 'factor',
    就業: 'factor',
    簽證: 'factor',
    移民: 'factor',
    留當地: 'factor',
    企業合作: 'factor',
    實習: 'factor',
    課程內容: 'factor',

    焦慮: 'emotion',
    不確定: 'emotion',
    猶豫: 'emotion',
    壓力: 'emotion',
    期待: 'emotion',
    安全感: 'emotion',
    困惑: 'emotion',
    拉扯: 'emotion',
    安心: 'emotion',

    自我覺察: 'thinking',
    比較: 'thinking',
    內在衝突: 'thinking',
    關鍵轉折: 'thinking',
    決策: 'thinking',
    重新評估: 'thinking',
    系統思考: 'thinking',
    選校邏輯: 'thinking',
    風險評估: 'thinking',

    行動計畫: 'action',
    學校清單: 'action',
    作品集: 'action',
    IELTS: 'action',
    申請準備: 'action',
    CV: 'action',
    SOP: 'action',
  },

  categoryStyles: {
    topic: {
      label: '主題',
      color: '#8B5CF6',
      backgroundColor: 'rgba(139, 92, 246, 0.16)',
      borderColor: 'rgba(139, 92, 246, 0.45)',
    },
    factor: {
      label: '考量因素',
      color: '#F59E0B',
      backgroundColor: 'rgba(245, 158, 11, 0.16)',
      borderColor: 'rgba(245, 158, 11, 0.45)',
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
      id: 'node-01',
      stage: 'trigger',
      stageLabel: '觸發情境',
      title: '開始思考自己未來到底適合走什麼方向',
      summary:
        '雖然已經有 UI/UX 與產品設計經驗，但開始意識到自己不確定是否想長期停留在純設計執行角色。',
      detail:
        '這是整條思考路徑的起點。使用者不是完全否定設計，而是開始覺察自己對未來角色的期待可能不只是畫面設計，而是更想參與問題定義、產品方向與策略討論。',
      tags: ['職涯探索', '自我定位', '設計背景', '未來規劃'],
      emotions: ['困惑', '不確定'],
      importance: 5,
      suggestedQuestion:
        '我不想繼續做的，是設計本身，還是目前工作型態中的某些部分？',
      position: { x: 120, y: 260 },
    },
    {
      id: 'node-02',
      stage: 'initial_appraisal',
      stageLabel: '初始判斷',
      title: '我好像不想只做純執行型設計',
      summary:
        '逐漸意識到自己對一直做執行與反覆修改視覺沒有那麼想長期投入。',
      detail:
        '這個節點代表初始判斷。使用者開始把不適感具體化：不是能力不夠，也不是不喜歡設計，而是希望工作中能有更多策略、溝通、分析與產品決策的參與。',
      tags: ['職涯方向', 'UIUX', '設計背景', '自我覺察'],
      emotions: ['猶豫', '不確定'],
      importance: 5,
      suggestedQuestion:
        '哪些工作內容會讓我覺得有成就感？哪些內容讓我覺得消耗？',
      position: { x: 300, y: 180 },
    },
    {
      id: 'node-03',
      stage: 'emotional_response',
      stageLabel: '情緒反應',
      title: '對未來有點焦慮，也有點卡住',
      summary:
        '因為已經投入設計領域一段時間，但又不確定下一步要怎麼走，因此產生焦慮與停滯感。',
      detail:
        '這個節點代表情緒層。使用者感受到焦慮，不只是因為要不要轉職，而是因為這個決定牽涉到未來留學、就業、國家選擇與長期生活方向。',
      tags: ['焦慮', '不確定', '壓力', '職涯探索'],
      emotions: ['焦慮', '壓力'],
      importance: 4,
      suggestedQuestion:
        '我現在最害怕失去的是穩定、安全感，還是未來的可能性？',
      position: { x: 480, y: 260 },
    },
    {
      id: 'node-04',
      stage: 'core_concern',
      stageLabel: '核心擔憂',
      title: '擔心純 UX 市場競爭高，未來發展受限',
      summary:
        '使用者擔心如果只走 UX / UI，未來職缺競爭會很激烈，也未必符合自己想更靠近產品與策略的期待。',
      detail:
        '這裡的核心擔憂不只是找不找得到工作，而是擔心自己被限制在偏執行的設計角色裡，無法發揮溝通、觀察、需求理解與策略思考的能力。',
      tags: ['就業', 'UIUX', '風險評估', '職涯方向'],
      emotions: ['不安', '焦慮'],
      importance: 5,
      suggestedQuestion:
        '如果我不只把自己定位成 UX Designer，我還能怎麼描述自己的價值？',
      position: { x: 660, y: 180 },
    },
    {
      id: 'node-05',
      stage: 'meaning_making',
      stageLabel: '意義詮釋',
      title: '我真正想要的是更接近策略、產品與人互動的工作',
      summary:
        '逐漸發現自己喜歡的不只是做畫面，而是理解需求、整理問題、與人溝通，並參與產品方向。',
      detail:
        '這個節點開始把原本模糊的焦慮轉化成更清楚的自我理解。使用者意識到自己的興趣與優勢包含使用者洞察、跨部門溝通、產品思維與商業理解。',
      tags: ['Product', 'Strategy', 'Business', '自我覺察'],
      emotions: ['期待', '清晰'],
      importance: 5,
      suggestedQuestion:
        '我過去哪些經驗最能證明自己有產品、策略與溝通能力？',
      position: { x: 840, y: 260 },
    },
    {
      id: 'node-06',
      stage: 'alternative_evaluation',
      stageLabel: '職位比較',
      title: '開始比較 UX、PM、AM、Customer Success、Strategy 類方向',
      summary:
        '使用者開始探索不同職位，看哪些角色能更好結合自己的設計背景、溝通能力與商業興趣。',
      detail:
        '這個階段不再只是問『我要不要做設計』，而是開始比較不同角色的工作內容、技能需求、轉換成本與長期發展性。',
      tags: ['比較', 'PM', 'AM', 'Strategy', 'Product'],
      emotions: ['猶豫', '期待'],
      importance: 4,
      suggestedQuestion:
        '這些角色中，哪一種最能同時滿足我的興趣、能力與現實需求？',
      position: { x: 1020, y: 180 },
    },
    {
      id: 'node-07',
      stage: 'internal_conflict',
      stageLabel: '內在衝突',
      title: '要走真正喜歡的方向，還是走最穩定、最容易找到工作的路？',
      summary:
        '使用者在理想興趣與現實考量之間拉扯，既想找到更適合自己的定位，也擔心市場與轉換風險。',
      detail:
        '這個節點是典型的內在衝突：一邊是想往更產品、策略、商業的方向發展；另一邊是考慮就業、薪資、簽證、轉職成本與留在國外的可能性。',
      tags: ['內在衝突', '就業', '安全感', '風險評估'],
      emotions: ['焦慮', '拉扯', '不確定'],
      importance: 5,
      suggestedQuestion:
        '我可以怎麼設計一條不用一次完全轉向、但能逐步靠近目標的路？',
      position: { x: 1200, y: 260 },
    },
    {
      id: 'node-08',
      stage: 'turning_point',
      stageLabel: '關鍵轉折',
      title: '發現自己其實更喜歡用設計背景解決商業與產品問題',
      summary:
        '使用者意識到自己不是要離開設計，而是要把設計作為底層能力，往更策略、更產品、更 business-aligned 的方向延伸。',
      detail:
        '這是第一段路徑的重要轉折。設計不再只是 job title，而是成為使用者理解問題、洞察需求、溝通解決方案與推動產品決策的核心能力。',
      tags: ['關鍵轉折', 'Product', 'Business', '職涯方向'],
      emotions: ['清晰', '期待'],
      importance: 5,
      suggestedQuestion:
        '我該如何在履歷與作品集中，把設計能力轉譯成產品與商業價值？',
      position: { x: 1380, y: 180 },
    },
    {
      id: 'node-09',
      stage: 'tentative_decision',
      stageLabel: '暫定職涯方向',
      title: '未來方向偏向 Product / Strategy / Business-aligned roles',
      summary:
        '目前較適合的方向包括 Product Designer（偏策略）、Product Manager、Account Manager、Customer Success、Technology / Innovation Management 相關角色。',
      detail:
        '這不是最終定案，而是目前最合理的暫定方向。它保留設計背景的優勢，同時讓使用者有機會往產品、策略、商業與國際職涯發展。',
      tags: ['決策', 'Product', 'PM', 'AM', 'Technology Management'],
      emotions: ['期待', '安心'],
      importance: 5,
      suggestedQuestion: '哪一種研究所方向最能支撐這個職涯定位？',
      position: { x: 1560, y: 260 },
    },
    {
      id: 'node-10',
      stage: 'bridge',
      stageLabel: '路徑銜接',
      title: '既然方向不是純設計，研究所也不能只看純 HCI',
      summary:
        '當職涯方向逐漸清楚後，使用者開始意識到選校不應只看 HCI，也要考慮 Technology Management、Innovation Management 或商業導向課程。',
      detail:
        '這個節點把職涯探索連到選校策略。研究所不只是學歷，而是幫使用者進入下一個職涯角色的橋樑。',
      tags: ['研究所', '選校邏輯', 'HCI', 'Technology Management'],
      emotions: ['清醒', '務實'],
      importance: 5,
      suggestedQuestion:
        '我選研究所時，應該優先看興趣、排名、就業，還是長期移動性？',
      position: { x: 1740, y: 180 },
    },
    {
      id: 'node-11',
      stage: 'criteria_setting',
      stageLabel: '建立標準',
      title: '開始建立選學校與科系的標準',
      summary:
        '使用者開始從單純比較學校名氣，轉向建立一套更完整的決策標準。',
      detail:
        '這裡的重點是從『哪間學校最好』轉成『哪個科系最適合我的背景、預算、職涯目標與留下來工作的可能性』。',
      tags: ['選校', '選校邏輯', '系統思考', '研究所'],
      emotions: ['理性', '有條理'],
      importance: 5,
      suggestedQuestion: '如果只能選三個最重要的選校條件，我會選哪三個？',
      position: { x: 1920, y: 260 },
    },
    {
      id: 'node-12',
      stage: 'criteria_factor',
      stageLabel: '考量因素',
      title: '學費與生活費是否在可接受範圍內',
      summary:
        '財務成為重要條件，因為不同國家與學校的總預算差異很大，會直接影響申請策略與風險承受度。',
      detail:
        '使用者需要比較美國、德國、荷蘭等不同地區的學費、生活費與可能貸款壓力，並思考投資報酬率是否合理。',
      tags: ['財務', '預算', '學費', '生活費', '投資報酬率'],
      emotions: ['壓力', '務實'],
      importance: 5,
      suggestedQuestion:
        '這個學位需要帶來什麼樣的職涯機會，才值得這筆投入？',
      position: { x: 2100, y: 80 },
    },
    {
      id: 'node-13',
      stage: 'criteria_factor',
      stageLabel: '考量因素',
      title: '畢業後是否容易找到工作、留下來發展',
      summary:
        '使用者重視畢業後的就業結果，也希望有機會在當地累積國際工作經驗。',
      detail:
        '這個條件包含學校就業資源、當地產業機會、簽證制度、OPT / H1B 或歐洲留才政策，以及大公司或跨國企業的機會。',
      tags: ['就業', '移民', '留當地', '簽證', '職涯方向'],
      emotions: ['不安', '期待'],
      importance: 5,
      suggestedQuestion: '哪個國家的學制與簽證路徑，最符合我想留下工作的目標？',
      position: { x: 2100, y: 220 },
    },
    {
      id: 'node-14',
      stage: 'criteria_factor',
      stageLabel: '考量因素',
      title: '城市資源、產業機會、地點是否太偏',
      summary:
        '地理位置會影響生活品質、實習機會、人脈、產業連結與求職便利性。',
      detail:
        '使用者擔心學校地點若太偏僻，可能會影響生活適應、實習機會與未來求職。城市規模與附近產業也會成為選校因素。',
      tags: ['地理位置', '城市規模', '偏遠', '生活機能', '產業資源'],
      emotions: ['擔心', '猶豫'],
      importance: 4,
      suggestedQuestion:
        '我需要的是安靜低成本的生活，還是更靠近產業與人脈的城市環境？',
      position: { x: 2100, y: 360 },
    },
    {
      id: 'node-15',
      stage: 'criteria_factor',
      stageLabel: '考量因素',
      title: '課程偏 UX，還是更偏管理、策略與商業',
      summary:
        '使用者開始比較不同課程是否能支撐未來往 Product、Strategy、Technology Management 或 Innovation 方向發展。',
      detail:
        'HCI 能延續 UX 與使用者研究能力；Technology Management / Innovation Management 則可能更接近商業、策略、產品管理與技術產業。',
      tags: ['課程內容', 'HCI', 'Technology Management', 'Innovation Management', 'Business'],
      emotions: ['理性', '期待'],
      importance: 5,
      suggestedQuestion:
        '我想讓研究所補足的是技術、人因研究、商業策略，還是產品管理能力？',
      position: { x: 2100, y: 500 },
    },
    {
      id: 'node-16',
      stage: 'criteria_factor',
      stageLabel: '考量因素',
      title: '學校是否有企業合作、實習與就業資源',
      summary:
        '使用者重視學校是否能提供實務連結，尤其是和當地企業、科技產業或汽車產業的合作機會。',
      detail:
        '這個條件與未來就業高度相關。產學合作、實習、career service、校友網絡與所在城市的產業密度，都會影響學位的實際價值。',
      tags: ['企業合作', '實習', '就業', '產業資源'],
      emotions: ['務實', '期待'],
      importance: 5,
      suggestedQuestion: '這間學校能不能幫我更靠近想進入的產業與職位？',
      position: { x: 2100, y: 640 },
    },
    {
      id: 'node-17',
      stage: 'alternative_evaluation',
      stageLabel: '校系比較',
      title: '開始比較 HCI、Technology Management、Innovation Management 等方向',
      summary:
        '使用者開始理解不同科系會導向不同職涯路徑，並思考哪一種最適合自己的背景與未來目標。',
      detail:
        'HCI 較容易連到 UX、Product Design、User Research；Technology Management / Innovation Management 則更容易連到 PM、AM、Strategy、Innovation 或商業導向角色。',
      tags: ['比較', 'HCI', 'Technology Management', 'Innovation Management', '選校'],
      emotions: ['思考', '猶豫'],
      importance: 5,
      suggestedQuestion:
        '哪個科系名稱與課程內容，最能讓我的履歷故事變得更合理？',
      position: { x: 2320, y: 260 },
    },
    {
      id: 'node-18',
      stage: 'internal_conflict',
      stageLabel: '內在衝突',
      title: '要選最有興趣的，還是最有就業與留下來機會的？',
      summary:
        '使用者在興趣、成本、國家偏好、簽證風險與就業機會之間進行取捨。',
      detail:
        '美國可能更符合文化與職涯想像，但成本高且簽證不確定；德國與荷蘭可能較務實，預算和畢業後留下來的可行性相對更高。',
      tags: ['內在衝突', '財務', '簽證', '就業', '風險評估'],
      emotions: ['拉扯', '焦慮', '期待'],
      importance: 5,
      suggestedQuestion: '我願意為了美國機會承擔多少成本與簽證不確定性？',
      position: { x: 2500, y: 180 },
    },
    {
      id: 'node-19',
      stage: 'turning_point',
      stageLabel: '關鍵轉折',
      title: '選校不只是選排名，而是選能支撐未來職涯方向的系統',
      summary:
        '使用者從單純看學校名氣，轉向評估課程、地點、就業、成本與長期發展的整體組合。',
      detail:
        '這是選校階段的重要轉折。研究所被重新理解為一個職涯轉換系統，而不是單一學歷標籤。',
      tags: ['關鍵轉折', '系統思考', '投資報酬率', '選校邏輯'],
      emotions: ['清晰', '務實'],
      importance: 5,
      suggestedQuestion:
        '哪個選項不是看起來最好，而是對我的整體人生策略最合理？',
      position: { x: 2680, y: 260 },
    },
    {
      id: 'node-20',
      stage: 'tentative_decision',
      stageLabel: '暫定選校方向',
      title: '申請方向以 HCI + 商業/管理導向相關科系並行',
      summary:
        '使用者目前較適合採取雙軌策略：一部分申請 HCI / Human Factors / UX 類，一部分申請 Technology Management / Innovation / Human-Technology Interaction 類。',
      detail:
        '這個策略能保留彈性。HCI 延續設計與使用者研究優勢；商業/管理導向科系則幫助使用者往 Product、Strategy、Tech Management 或 AM 類角色移動。',
      tags: ['決策', 'HCI', 'Technology Management', 'Innovation Management', '選校'],
      emotions: ['有方向', '安心'],
      importance: 5,
      suggestedQuestion: '我應該如何安排夢幻校、務實校與安全校的比例？',
      position: { x: 2860, y: 180 },
    },
    {
      id: 'node-21',
      stage: 'next_action',
      stageLabel: '下一步行動',
      title: '開始整理學校清單、作品集、英文與申請策略',
      summary:
        '思考逐漸進入執行階段，下一步是整理學校清單、作品集方向、CV、SOP、英文成績與申請時程。',
      detail:
        '這個節點代表從反思轉向行動。使用者需要把前面釐清的職涯定位，轉換成作品集故事、申請材料與具體學校清單。',
      tags: ['行動計畫', '學校清單', '作品集', 'IELTS', '申請準備', 'CV', 'SOP'],
      emotions: ['有方向', '壓力'],
      importance: 5,
      suggestedQuestion:
        '我現在最該先完成哪一件事，才能讓申請計畫開始前進？',
      position: { x: 3040, y: 260 },
    },
    {
      id: 'node-22',
      stage: 'reappraisal',
      stageLabel: '重新評估',
      title: '邊申請邊修正方向，持續確認自己真正想走的路',
      summary:
        '這條路徑不是一次性決定，而是會隨著更多資訊、作品集發展、申請結果與職涯理解而持續修正。',
      detail:
        '重新評估是 Mindscape 的核心精神：不是要求使用者一次做出完美決定，而是讓使用者能夠看見自己的思考如何演變，並在每次新資訊出現時更新路徑。',
      tags: ['重新評估', '自我覺察', '決策', '行動計畫'],
      emotions: ['穩定', '開放'],
      importance: 4,
      suggestedQuestion:
        '當我回頭看這條路徑時，哪些想法已經改變？哪些核心需求仍然一樣？',
      position: { x: 3220, y: 180 },
    },
  ],

  edges: [
    { id: 'edge-01', source: 'node-01', target: 'node-02', relationship: 'leads_to', label: '開始形成初步判斷' },
    { id: 'edge-02', source: 'node-02', target: 'node-03', relationship: 'triggers_emotion', label: '不確定感帶來焦慮' },
    { id: 'edge-03', source: 'node-03', target: 'node-04', relationship: 'reveals_concern', label: '情緒背後的核心擔憂' },
    { id: 'edge-04', source: 'node-04', target: 'node-05', relationship: 'leads_to_meaning', label: '從擔憂轉向理解需求' },
    { id: 'edge-05', source: 'node-05', target: 'node-06', relationship: 'opens_options', label: '開始探索職位可能性' },
    { id: 'edge-06', source: 'node-06', target: 'node-07', relationship: 'creates_conflict', label: '興趣與現實產生拉扯' },
    { id: 'edge-07', source: 'node-07', target: 'node-08', relationship: 'turning_point', label: '重新定義設計能力' },
    { id: 'edge-08', source: 'node-08', target: 'node-09', relationship: 'supports_decision', label: '形成暫定職涯方向' },
    { id: 'edge-09', source: 'node-09', target: 'node-10', relationship: 'bridges_to_school_choice', label: '從職涯方向推回校系選擇' },
    { id: 'edge-10', source: 'node-10', target: 'node-11', relationship: 'sets_criteria', label: '建立選校標準' },
    { id: 'edge-11', source: 'node-11', target: 'node-12', relationship: 'has_factor', label: '財務條件' },
    { id: 'edge-12', source: 'node-11', target: 'node-13', relationship: 'has_factor', label: '就業與留當地' },
    { id: 'edge-13', source: 'node-11', target: 'node-14', relationship: 'has_factor', label: '地理位置' },
    { id: 'edge-14', source: 'node-11', target: 'node-15', relationship: 'has_factor', label: '課程方向' },
    { id: 'edge-15', source: 'node-11', target: 'node-16', relationship: 'has_factor', label: '企業合作與實習' },
    { id: 'edge-16', source: 'node-11', target: 'node-17', relationship: 'leads_to_comparison', label: '根據條件比較校系' },
    { id: 'edge-17', source: 'node-17', target: 'node-18', relationship: 'creates_conflict', label: '興趣、成本與就業拉扯' },
    { id: 'edge-18', source: 'node-18', target: 'node-19', relationship: 'turning_point', label: '從排名轉向系統評估' },
    { id: 'edge-19', source: 'node-19', target: 'node-20', relationship: 'supports_decision', label: '形成暫定選校策略' },
    { id: 'edge-20', source: 'node-20', target: 'node-21', relationship: 'leads_to_action', label: '進入申請準備' },
    { id: 'edge-21', source: 'node-21', target: 'node-22', relationship: 'reappraisal', label: '持續修正與回顧' },
  ],
}

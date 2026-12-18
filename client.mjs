/**
 * FAU 制造工艺顾问 · 工作台前端。
 * 单文件自包含：宿主以 Blob 模块加载本入口，相对模块路径无效，因此不从这里 import 其它文件。
 * 界面外壳按 Studio 当前语言显示；知识正文保持文档原文（中文脱敏版），不改写、不翻译。
 */

const FALLBACK_LOCALES = ['en', 'zh', 'zh-TW', 'ja', 'ko', 'fr', 'es', 'de', 'pt', 'ru', 'ar', 'tr']

export const workbenchMessages = {
  en: {
    title: 'FAU Manufacturing Advisor',
    subtitle: 'Process advisor for FA/FAU fibre-array manufacturing. Answers quote the bundled documents and their stated data scope.',
    tabs: { library: 'Knowledge base', wizard: 'Low-power diagnosis', search: 'Quick lookup' },
    searchPlaceholder: 'Describe the symptom, e.g. "end faces pass but insertion loss stays high"',
    searchAction: 'Search',
    searching: 'Searching…',
    noMatch: 'No matching passage. Try a term used in the documents, or read a document in full.',
    loading: 'Loading…',
    docsLabel: 'documents',
    score: 'score',
    reset: 'Reset',
    conclusion: 'Conclusion so far',
    nothingChecked: 'Nothing selected yet.',
    dataScopeNote: 'All figures come from public sources; the documents state which are process-ceiling displays, mass-production specs or worked examples. Quote the stated scope.',
    libraryHint: 'Pick a document on the left. Content is shown verbatim.',
    failLoad: 'Could not load the knowledge base:',
  },
  zh: {
    title: 'FAU 制造工艺顾问',
    subtitle: '面向 FA/FAU 光纤阵列制造工程师的工艺顾问。回答一律引用随附文档原文，并注明数据口径。',
    tabs: { library: '知识库', wizard: '功率偏低排查', search: '速查' },
    searchPlaceholder: '输入问题或术语，例如：端面全过但插损压不下去',
    searchAction: '检索',
    searching: '检索中…',
    noMatch: '无命中片段。请改用文档中的术语，或到知识库读全文。',
    loading: '载入中…',
    docsLabel: '份文档',
    score: '相关度',
    reset: '重置',
    conclusion: '当前结论',
    nothingChecked: '尚未选择任何项。',
    dataScopeNote: '知识底座为公开资料整理（已脱敏）：引用时必须注明「工艺上限展示值／量产验收规格／设定算例」的口径。',
    libraryHint: '从左侧选择文档，正文按原文显示。',
    failLoad: '知识库载入失败：',
  },
  'zh-TW': {
    title: 'FAU 製造工藝顧問',
    subtitle: '面向 FA/FAU 光纖陣列製造工程師的工藝顧問。回答一律引用隨附文件原文，並註明資料口徑。',
    tabs: { library: '知識庫', wizard: '功率偏低排查', search: '速查' },
    searchPlaceholder: '輸入問題或術語，例如：端面全過但插損壓不下去',
    searchAction: '檢索',
    searching: '檢索中…',
    noMatch: '無命中片段。請改用文件中的術語，或到知識庫讀全文。',
    loading: '載入中…',
    docsLabel: '份文件',
    score: '相關度',
    reset: '重設',
    conclusion: '目前結論',
    nothingChecked: '尚未選擇任何項。',
    dataScopeNote: '知識底座為公開資料整理（已脫敏）：引用時必須註明「工藝上限展示值／量產驗收規格／設定算例」的口徑。',
    libraryHint: '從左側選擇文件，正文按原文顯示。',
    failLoad: '知識庫載入失敗：',
  },
  ja: {
    title: 'FAU 製造プロセスアドバイザー',
    subtitle: 'FA/FAU 光ファイバアレイ製造技術者向けのプロセスアドバイザー。回答は同梱ドキュメントの原文を引用し、データの口径を明記します。',
    tabs: { library: 'ナレッジベース', wizard: '低パワー診断', search: 'クイック検索' },
    searchPlaceholder: '症状を入力（例：端面は合格だが挿入損失が下がらない）',
    searchAction: '検索',
    searching: '検索中…',
    noMatch: '該当する記述がありません。ドキュメント内の用語で試すか、全文を参照してください。',
    loading: '読み込み中…',
    docsLabel: '件のドキュメント',
    score: '関連度',
    reset: 'リセット',
    conclusion: '現時点の結論',
    nothingChecked: 'まだ何も選択されていません。',
    dataScopeNote: '数値は公開資料に基づきます。ドキュメントに記載された口径（工程上限値／量産規格／設定例）を必ず明記してください。',
    libraryHint: '左の一覧から文書を選択してください。本文は原文のまま表示されます。',
    failLoad: 'ナレッジベースの読み込みに失敗しました：',
  },
  ko: {
    title: 'FAU 제조 공정 어드바이저',
    subtitle: 'FA/FAU 광섬유 어레이 제조 엔지니어를 위한 공정 어드바이저입니다. 답변은 포함된 문서 원문을 인용하고 데이터 기준을 명시합니다.',
    tabs: { library: '지식 베이스', wizard: '저출력 진단', search: '빠른 조회' },
    searchPlaceholder: '증상을 입력하세요 (예: 단면은 정상인데 삽입 손실이 줄지 않음)',
    searchAction: '검색',
    searching: '검색 중…',
    noMatch: '일치하는 구절이 없습니다. 문서에 쓰인 용어로 다시 시도하거나 전문을 확인하세요.',
    loading: '불러오는 중…',
    docsLabel: '개 문서',
    score: '관련도',
    reset: '초기화',
    conclusion: '현재 결론',
    nothingChecked: '아직 선택된 항목이 없습니다.',
    dataScopeNote: '수치는 공개 자료 기준입니다. 문서에 명시된 기준(공정 상한값/양산 규격/설정 예시)을 반드시 밝히세요.',
    libraryHint: '왼쪽에서 문서를 선택하세요. 본문은 원문 그대로 표시됩니다.',
    failLoad: '지식 베이스를 불러오지 못했습니다:',
  },
  fr: {
    title: 'Conseiller de fabrication FAU',
    subtitle: 'Conseiller process pour les ingénieurs FA/FAU. Les réponses citent les documents fournis et précisent la portée des données.',
    tabs: { library: 'Base de connaissances', wizard: 'Diagnostic de puissance faible', search: 'Recherche rapide' },
    searchPlaceholder: 'Décrivez le symptôme, ex. « faces propres mais pertes d’insertion élevées »',
    searchAction: 'Rechercher',
    searching: 'Recherche…',
    noMatch: 'Aucun passage correspondant. Essayez un terme employé dans les documents ou consultez le texte intégral.',
    loading: 'Chargement…',
    docsLabel: 'documents',
    score: 'pertinence',
    reset: 'Réinitialiser',
    conclusion: 'Conclusion actuelle',
    nothingChecked: 'Aucun élément sélectionné.',
    dataScopeNote: 'Les chiffres proviennent de sources publiques ; précisez toujours la portée indiquée (valeur limite de process, spécification de série ou exemple calculé).',
    libraryHint: 'Choisissez un document à gauche. Le contenu est affiché tel quel.',
    failLoad: 'Échec du chargement de la base de connaissances :',
  },
  es: {
    title: 'Asesor de fabricación FAU',
    subtitle: 'Asesor de proceso para ingenieros de FA/FAU. Las respuestas citan los documentos incluidos e indican el alcance de los datos.',
    tabs: { library: 'Base de conocimiento', wizard: 'Diagnóstico de potencia baja', search: 'Consulta rápida' },
    searchPlaceholder: 'Describa el síntoma, p. ej. «caras ok pero la pérdida de inserción no baja»',
    searchAction: 'Buscar',
    searching: 'Buscando…',
    noMatch: 'Sin coincidencias. Pruebe con un término usado en los documentos o lea el texto completo.',
    loading: 'Cargando…',
    docsLabel: 'documentos',
    score: 'relevancia',
    reset: 'Restablecer',
    conclusion: 'Conclusión actual',
    nothingChecked: 'Aún no hay nada seleccionado.',
    dataScopeNote: 'Las cifras provienen de fuentes públicas; indique siempre el alcance declarado (valor límite de proceso, especificación de serie o ejemplo calculado).',
    libraryHint: 'Elija un documento a la izquierda. El contenido se muestra tal cual.',
    failLoad: 'No se pudo cargar la base de conocimiento:',
  },
  de: {
    title: 'FAU-Fertigungsberater',
    subtitle: 'Prozessberater für FA/FAU-Fertigungsingenieure. Antworten zitieren die beigefügten Dokumente und nennen deren Datenbezug.',
    tabs: { library: 'Wissensbasis', wizard: 'Diagnose niedriger Leistung', search: 'Schnellsuche' },
    searchPlaceholder: 'Symptom beschreiben, z. B. „Stirnflächen ok, Einfügedämpfung bleibt hoch“',
    searchAction: 'Suchen',
    searching: 'Suche…',
    noMatch: 'Kein passender Abschnitt. Verwenden Sie einen Begriff aus den Dokumenten oder lesen Sie den Volltext.',
    loading: 'Wird geladen…',
    docsLabel: 'Dokumente',
    score: 'Relevanz',
    reset: 'Zurücksetzen',
    conclusion: 'Aktuelles Ergebnis',
    nothingChecked: 'Noch nichts ausgewählt.',
    dataScopeNote: 'Alle Zahlen stammen aus öffentlichen Quellen; geben Sie stets den angegebenen Bezug an (Prozessobergrenze, Serienspezifikation oder Rechenbeispiel).',
    libraryHint: 'Wählen Sie links ein Dokument. Der Inhalt wird unverändert angezeigt.',
    failLoad: 'Wissensbasis konnte nicht geladen werden:',
  },
  pt: {
    title: 'Consultor de fabricação FAU',
    subtitle: 'Consultor de processo para engenheiros de FA/FAU. As respostas citam os documentos incluídos e indicam o escopo dos dados.',
    tabs: { library: 'Base de conhecimento', wizard: 'Diagnóstico de potência baixa', search: 'Consulta rápida' },
    searchPlaceholder: 'Descreva o sintoma, ex.: «faces ok mas a perda de inserção não baixa»',
    searchAction: 'Pesquisar',
    searching: 'Pesquisando…',
    noMatch: 'Nenhum trecho encontrado. Tente um termo usado nos documentos ou leia o texto completo.',
    loading: 'Carregando…',
    docsLabel: 'documentos',
    score: 'relevância',
    reset: 'Redefinir',
    conclusion: 'Conclusão atual',
    nothingChecked: 'Nada selecionado ainda.',
    dataScopeNote: 'Os números vêm de fontes públicas; indique sempre o escopo declarado (valor limite de processo, especificação de produção ou exemplo calculado).',
    libraryHint: 'Escolha um documento à esquerda. O conteúdo é exibido na íntegra.',
    failLoad: 'Falha ao carregar a base de conhecimento:',
  },
  ru: {
    title: 'Консультант по производству FAU',
    subtitle: 'Технолог-консультант для инженеров FA/FAU. Ответы ссылаются на приложенные документы и указывают оговорку данных.',
    tabs: { library: 'База знаний', wizard: 'Диагностика низкой мощности', search: 'Быстрый поиск' },
    searchPlaceholder: 'Опишите симптом, напр. «торцы в норме, но вносимые потери не снижаются»',
    searchAction: 'Найти',
    searching: 'Поиск…',
    noMatch: 'Совпадений нет. Используйте термин из документов или откройте полный текст.',
    loading: 'Загрузка…',
    docsLabel: 'документов',
    score: 'релевантность',
    reset: 'Сбросить',
    conclusion: 'Текущий вывод',
    nothingChecked: 'Пока ничего не выбрано.',
    dataScopeNote: 'Все цифры взяты из открытых источников; всегда указывайте оговорку (предельное значение процесса, серийная спецификация или расчётный пример).',
    libraryHint: 'Выберите документ слева. Содержимое показывается дословно.',
    failLoad: 'Не удалось загрузить базу знаний:',
  },
  ar: {
    title: 'مستشار تصنيع FAU',
    subtitle: 'مستشار عمليات لمهندسي تصنيع FA/FAU. تستشهد الإجابات بالمستندات المرفقة وتوضح نطاق البيانات.',
    tabs: { library: 'قاعدة المعرفة', wizard: 'تشخيص انخفاض القدرة', search: 'بحث سريع' },
    searchPlaceholder: 'صِف العَرَض، مثل: «الوجهان سليمان لكن خسارة الإدخال لا تنخفض»',
    searchAction: 'بحث',
    searching: 'جارٍ البحث…',
    noMatch: 'لا يوجد مقطع مطابق. جرّب مصطلحًا واردًا في المستندات أو اقرأ النص الكامل.',
    loading: 'جارٍ التحميل…',
    docsLabel: 'مستندات',
    score: 'درجة الصلة',
    reset: 'إعادة الضبط',
    conclusion: 'الخلاصة حتى الآن',
    nothingChecked: 'لم يتم اختيار أي عنصر بعد.',
    dataScopeNote: 'الأرقام مأخوذة من مصادر عامة؛ اذكر دائمًا النطاق المعلن (قيمة حدّية للعملية أو مواصفة إنتاج أو مثال محسوب).',
    libraryHint: 'اختر مستندًا من القائمة. يُعرض المحتوى كما هو.',
    failLoad: 'تعذّر تحميل قاعدة المعرفة:',
  },
  tr: {
    title: 'FAU Üretim Danışmanı',
    subtitle: 'FA/FAU üretim mühendisleri için süreç danışmanı. Yanıtlar pakete ekli belgelerden alıntı yapar ve veri kapsamını belirtir.',
    tabs: { library: 'Bilgi tabanı', wizard: 'Düşük güç teşhisi', search: 'Hızlı arama' },
    searchPlaceholder: 'Belirtiyi yazın, örn. «yüzeyler uygun ama ekleme kaybı düşmüyor»',
    searchAction: 'Ara',
    searching: 'Aranıyor…',
    noMatch: 'Eşleşen pasaj yok. Belgelerde geçen bir terimi deneyin veya tam metni okuyun.',
    loading: 'Yükleniyor…',
    docsLabel: 'belge',
    score: 'ilgi',
    reset: 'Sıfırla',
    conclusion: 'Güncel sonuç',
    nothingChecked: 'Henüz hiçbir seçim yapılmadı.',
    dataScopeNote: 'Tüm sayılar kamuya açık kaynaklardandır; belirtilen kapsamı (süreç üst sınırı, seri üretim şartnamesi veya hesap örneği) her zaman yazın.',
    libraryHint: 'Soldan bir belge seçin. İçerik olduğu gibi gösterilir.',
    failLoad: 'Bilgi tabanı yüklenemedi:',
  },
}

/** 排查向导内容取自 fau-power-low-troubleshooting.md 的判据原文，不做改写。 */
const WIZARD = {
  quantity: '量级先记住：光纤衰减 ≈0.2 dB/km，FAU 里那截光纤就算 1 m 也只贡献 0.0002 dB。1 dB 的差，绝不可能是「纤芯玻璃材质」造成的。能吃 1 dB 的只有：距离/焦斑、端面状态、模场直径、芯包同心度、界面结构。',
  step1: [
    { id: 'z-moved', label: '峰值位置移动了', verdict: '距离/长度问题（新件更长 → 沿用了旧 Z 参数？）' },
    { id: 'z-lower', label: '位置没动、峰值低了', verdict: '端面/界面/模场' },
  ],
  step2: [
    { id: 'rl-15', label: 'RL ≈ 15 dB', verdict: '端面没膜/有空隙/界面失配', action: '查端面完成度 + 有无胶合结构' },
    { id: 'rl-50', label: 'RL ≥ 50 dB 但 IL 差', verdict: '模场/端面几何/距离', action: '查 MFD·芯径·同心度；回 STEP 1' },
    { id: 'rl-unstable', label: '读数不稳', verdict: '污染/接触不良', action: '擦净复测；查夹具贴合' },
  ],
  suspects: [
    '1. 长度变化 → 耦合距离/焦斑偏移（Z 是重扫的还是沿用旧参数？5 分钟）',
    '2. 少了胶合/盖板 → 界面空气隙（测 RL；侧视显微看有无胶层；问供应商）',
    '3. 件属性：打样件 ≠ 量产工艺件（问：量产工艺件还是打样件？走几道？）',
    '4. 端面状态（抛光/角度/膜层）（端面检测仪看原始图，非翻拍/缩放图）',
    '5. MFD / 芯径不匹配（查 MFD@1310、NA、芯径）',
    '6. 芯包同心度误差（查 concentricity，<0.5 µm）',
    '7. 污染 / 划伤（显微镜 + 擦净复测）',
  ],
  note: '备注：「磨砂」是好件常见外观——说明雾面大概率不在主通光面上；新件「透明发亮」反而提示：可能少了一层膜或胶，界面由「玻璃-胶-玻璃」变成「玻璃-空气-玻璃」。',
}

function resolveLocale(ctx) {
  const requested = String((ctx && ctx.locale) || 'en').replaceAll('_', '-').toLowerCase()
  if (FALLBACK_LOCALES.includes(requested)) return requested
  const base = requested.split('-')[0]
  return FALLBACK_LOCALES.includes(base) ? base : 'en'
}

function el(tag, className, text) {
  const node = document.createElement(tag)
  if (className) node.className = className
  if (text !== undefined) node.textContent = text
  return node
}

/** 行内格式：粗体、行内代码、链接。全部走 DOM API，不拼接 HTML 字符串。 */
function renderInline(parent, text) {
  const pattern = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\))/g
  let cursor = 0
  for (const match of text.matchAll(pattern)) {
    if (match.index > cursor) parent.append(document.createTextNode(text.slice(cursor, match.index)))
    const token = match[0]
    if (token.startsWith('**')) parent.append(el('strong', null, token.slice(2, -2)))
    else if (token.startsWith('`')) parent.append(el('code', null, token.slice(1, -1)))
    else {
      const link = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(token)
      const anchor = el('a', null, link[1])
      anchor.href = link[2]
      anchor.target = '_blank'
      anchor.rel = 'noreferrer noopener'
      parent.append(anchor)
    }
    cursor = match.index + token.length
  }
  if (cursor < text.length) parent.append(document.createTextNode(text.slice(cursor)))
}

function splitRow(line) {
  const trimmed = line.trim().replace(/^\|/, '').replace(/\|$/, '')
  return trimmed.split('|').map(cell => cell.trim())
}

function isDivider(line) {
  return /^\s*\|?[\s:|-]*-[\s:|-]*\|?\s*$/.test(line) && line.includes('-')
}

/** 精简 Markdown 渲染：标题、表格、列表、引用、代码块、分隔线、段落。 */
export function renderMarkdown(container, markdown) {
  const lines = String(markdown).split('\n')
  let i = 0
  let list = null
  const closeList = () => { list = null }
  while (i < lines.length) {
    const line = lines[i]
    if (!line.trim()) { i += 1; closeList(); continue }
    if (line.trim().startsWith('```')) {
      const body = []
      i += 1
      while (i < lines.length && !lines[i].trim().startsWith('```')) { body.push(lines[i]); i += 1 }
      i += 1
      const pre = el('pre')
      pre.append(el('code', null, body.join('\n')))
      container.append(pre)
      closeList()
      continue
    }
    if (line.trim().startsWith('|') && isDivider(lines[i + 1] || '')) {
      const table = el('table')
      const head = el('thead')
      const headRow = el('tr')
      for (const cell of splitRow(line)) {
        const th = el('th')
        renderInline(th, cell)
        headRow.append(th)
      }
      head.append(headRow)
      table.append(head)
      const body = el('tbody')
      i += 2
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        const row = el('tr')
        for (const cell of splitRow(lines[i])) {
          const td = el('td')
          renderInline(td, cell)
          row.append(td)
        }
        body.append(row)
        i += 1
      }
      table.append(body)
      container.append(table)
      closeList()
      continue
    }
    const heading = /^(#{1,6})\s+(.*)$/.exec(line)
    if (heading) {
      const level = Math.min(heading[1].length + 1, 6)
      const node = el(`h${level}`)
      renderInline(node, heading[2])
      container.append(node)
      closeList()
      i += 1
      continue
    }
    if (/^\s*>/.test(line)) {
      const quote = el('blockquote')
      while (i < lines.length && /^\s*>/.test(lines[i])) {
        renderInline(quote, lines[i].replace(/^\s*>\s?/, ''))
        quote.append(document.createElement('br'))
        i += 1
      }
      container.append(quote)
      closeList()
      continue
    }
    if (/^\s*[-*]\s+/.test(line)) {
      if (!list || list.tagName !== 'UL') { list = el('ul'); container.append(list) }
      const item = el('li')
      renderInline(item, line.replace(/^\s*[-*]\s+/, ''))
      list.append(item)
      i += 1
      continue
    }
    if (/^\s*\d+\.\s+/.test(line)) {
      if (!list || list.tagName !== 'OL') { list = el('ol'); container.append(list) }
      const item = el('li')
      renderInline(item, line.replace(/^\s*\d+\.\s+/, ''))
      list.append(item)
      i += 1
      continue
    }
    if (/^\s*(-{3,}|\*{3,})\s*$/.test(line)) {
      container.append(el('hr'))
      closeList()
      i += 1
      continue
    }
    const paragraph = el('p')
    renderInline(paragraph, line.trim())
    container.append(paragraph)
    closeList()
    i += 1
  }
}

const STYLE = `
.fau-root { display: flex; flex-direction: column; gap: calc(12px * var(--spacing-scale, 1)); height: 100%; padding: 16px; box-sizing: border-box; font-family: var(--font-family, inherit); font-size: var(--font-size-base, 14px); line-height: var(--line-height, 1.6); color: inherit; overflow: hidden; }
.fau-head { display: flex; flex-direction: column; gap: 6px; }
.fau-head h1 { margin: 0; font-size: 1.25em; letter-spacing: var(--letter-spacing, normal); }
.fau-sub { margin: 0; opacity: .7; font-size: .92em; }
.fau-tabs { display: flex; gap: 6px; flex-wrap: wrap; }
.fau-tabs button { font: inherit; color: inherit; cursor: pointer; padding: 6px 12px; border-radius: var(--radius-component, 8px); border: var(--border-width, 1px) solid var(--theme-input-border, rgba(127,127,127,.3)); background: transparent; }
.fau-tabs button[aria-selected="true"] { background: var(--theme-input-bg, rgba(127,127,127,.14)); border-color: currentColor; font-weight: 600; }
.fau-panel { flex: 1; min-height: 0; overflow: auto; }
.fau-split { display: grid; grid-template-columns: minmax(180px, 260px) 1fr; gap: calc(12px * var(--spacing-scale, 1)); height: 100%; min-height: 0; }
.fau-list { display: flex; flex-direction: column; gap: 6px; overflow: auto; }
.fau-list button { text-align: start; font: inherit; color: inherit; cursor: pointer; padding: 8px 10px; border-radius: var(--radius-component, 8px); border: var(--border-width, 1px) solid var(--theme-card-border, rgba(127,127,127,.25)); background: var(--theme-card-bg, rgba(127,127,127,.06)); }
.fau-list button[aria-current="true"] { border-color: currentColor; font-weight: 600; }
.fau-list small { display: block; opacity: .65; margin-top: 4px; }
.fau-doc { overflow: auto; padding-inline-end: 8px; }
.fau-doc h2, .fau-doc h3, .fau-doc h4 { margin: 1.1em 0 .45em; }
.fau-doc p { margin: .5em 0; }
.fau-doc table { border-collapse: collapse; width: 100%; margin: .7em 0; font-size: .95em; }
.fau-doc th, .fau-doc td { border: var(--border-width, 1px) solid var(--theme-card-border, rgba(127,127,127,.3)); padding: 6px 8px; text-align: start; vertical-align: top; }
.fau-doc th { background: var(--theme-card-bg, rgba(127,127,127,.1)); }
.fau-doc blockquote { margin: .6em 0; padding: 6px 12px; border-inline-start: 3px solid currentColor; opacity: .85; background: var(--theme-card-bg, rgba(127,127,127,.06)); }
.fau-doc code { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; background: var(--theme-input-bg, rgba(127,127,127,.14)); padding: 1px 4px; border-radius: 4px; }
.fau-doc pre { overflow: auto; padding: 10px; border-radius: var(--radius-component, 8px); background: var(--theme-input-bg, rgba(127,127,127,.14)); }
.fau-toolbar { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
.fau-toolbar input { flex: 1; min-width: 200px; font: inherit; color: inherit; padding: 8px 10px; border-radius: var(--radius-component, 8px); border: var(--border-width, 1px) solid var(--theme-input-border, rgba(127,127,127,.3)); background: var(--theme-input-bg, rgba(127,127,127,.06)); height: var(--control-height, auto); }
.fau-btn { font: inherit; color: inherit; cursor: pointer; padding: 8px 14px; border-radius: var(--radius-component, 8px); border: var(--border-width, 1px) solid var(--theme-input-border, rgba(127,127,127,.3)); background: var(--theme-input-bg, rgba(127,127,127,.12)); }
.fau-card { border: var(--border-width, 1px) solid var(--theme-card-border, rgba(127,127,127,.25)); background: var(--theme-card-bg, rgba(127,127,127,.06)); border-radius: var(--theme-card-radius, var(--radius-component, 8px)); padding: 12px; margin: 10px 0; }
.fau-card h3 { margin: 0 0 8px; font-size: 1em; }
.fau-field { display: flex; gap: 10px; align-items: center; margin: 6px 0; flex-wrap: wrap; }
.fau-field label { min-width: 9em; }
.fau-field input[type="number"] { width: 7em; font: inherit; color: inherit; padding: 4px 6px; border-radius: 6px; border: var(--border-width, 1px) solid var(--theme-input-border, rgba(127,127,127,.3)); background: var(--theme-input-bg, rgba(127,127,127,.06)); }
.fau-option { display: flex; gap: 8px; align-items: flex-start; margin: 6px 0; cursor: pointer; }
.fau-option input { margin-top: .3em; }
.fau-verdict { margin: 6px 0 0; padding: 8px 10px; border-inline-start: 3px solid currentColor; background: var(--theme-card-bg, rgba(127,127,127,.08)); }
.fau-muted { opacity: .68; font-size: .92em; }
.fau-match { border-inline-start: 3px solid currentColor; padding: 4px 0 4px 10px; margin: 10px 0; }
.fau-match .fau-src { font-size: .88em; opacity: .7; display: block; margin-bottom: 4px; }
.fau-match pre { white-space: pre-wrap; margin: 0; font-family: inherit; }
.fau-error { opacity: .9; }
`

function mountWorkbench(root, ctx) {
  const locale = resolveLocale(ctx)
  const labels = workbenchMessages[locale] || workbenchMessages.en
  root.lang = locale
  root.dir = locale === 'ar' ? 'rtl' : 'ltr'

  const style = el('style')
  style.textContent = STYLE
  root.append(style)

  const app = el('div', 'fau-root')
  const head = el('div', 'fau-head')
  head.append(el('h1', null, labels.title), el('p', 'fau-sub', labels.subtitle))
  const tabs = el('nav', 'fau-tabs')
  const panel = el('div', 'fau-panel')
  app.append(head, tabs, panel)
  root.append(app)

  const views = {}
  let active = 'library'
  const buttons = {}
  for (const key of ['library', 'wizard', 'search']) {
    const button = el('button', null, labels.tabs[key])
    button.type = 'button'
    button.onclick = () => {
      active = key
      for (const [id, node] of Object.entries(buttons)) node.setAttribute('aria-selected', String(id === key))
      panel.replaceChildren(views[key])
    }
    buttons[key] = button
    tabs.append(button)
  }

  // ---- 知识库 ----
  const library = el('div', 'fau-split')
  const list = el('div', 'fau-list')
  const docPane = el('div', 'fau-doc')
  docPane.append(el('p', 'fau-muted', labels.libraryHint))
  library.append(list, docPane)
  views.library = library

  const openDoc = async id => {
    for (const node of list.children) node.setAttribute('aria-current', String(node.dataset.docId === id))
    docPane.replaceChildren(el('p', 'fau-muted', labels.loading))
    try {
      const doc = await ctx.rpc.call('read-doc', { doc: id })
      docPane.replaceChildren()
      renderMarkdown(docPane, doc.content)
    } catch (error) {
      docPane.replaceChildren(el('p', 'fau-error', `${labels.failLoad} ${error.message}`))
    }
  }

  ctx.rpc.call('list-docs')
    .then(result => {
      list.replaceChildren()
      for (const doc of result.docs) {
        const button = el('button')
        button.type = 'button'
        button.dataset.docId = doc.id
        button.append(el('span', null, doc.title), el('small', null, doc.summary))
        button.onclick = () => { void openDoc(doc.id) }
        list.append(button)
      }
      const first = result.docs[0]
      if (first) void openDoc(first.id)
    })
    .catch(error => list.append(el('p', 'fau-error', `${labels.failLoad} ${error.message}`)))

  // ---- 功率偏低排查向导 ----
  const wizard = el('div')
  wizard.append(el('p', 'fau-muted', WIZARD.quantity))
  const conclusion = el('div', 'fau-card')
  const conclusionBody = el('div')
  const refresh = () => {
    const picks = [...wizard.querySelectorAll('[data-verdict]:checked')].map(node => node.dataset.verdict)
    const notes = [...wizard.querySelectorAll('[data-suspect]:checked')].map(node => node.dataset.suspect)
    conclusionBody.replaceChildren()
    if (!picks.length && !notes.length) conclusionBody.append(el('p', 'fau-muted', labels.nothingChecked))
    if (picks.length) {
      const ul = el('ul')
      for (const pick of picks) ul.append(el('li', null, pick))
      conclusionBody.append(ul)
    }
    if (notes.length) {
      const ul = el('ul')
      for (const note of notes) ul.append(el('li', null, note))
      conclusionBody.append(ul)
    }
  }
  conclusion.append(el('h3', null, labels.conclusion), conclusionBody)

  const stepBlock = (title, entries) => {
    const card = el('div', 'fau-card')
    card.append(el('h3', null, title))
    for (const entry of entries) {
      const option = el('label', 'fau-option')
      const box = el('input')
      box.type = 'checkbox'
      box.dataset.verdict = entry.action ? `${entry.verdict} → ${entry.action}` : entry.verdict
      box.onchange = refresh
      option.append(box, el('span', null, entry.label))
      card.append(option)
    }
    return card
  }

  wizard.append(
    stepBlock('STEP 1 Z 轴扫描（一条曲线砍掉一半嫌疑）：看峰值位置和峰值高度', WIZARD.step1),
    stepBlock('STEP 2 测 RL（最省事的一刀）', WIZARD.step2),
  )
  const suspects = el('div', 'fau-card')
  suspects.append(el('h3', null, '嫌疑对照（按「概率×可查性」排序，逐条打勾排除）'))
  for (const item of WIZARD.suspects) {
    const option = el('label', 'fau-option')
    const box = el('input')
    box.type = 'checkbox'
    box.dataset.suspect = item
    box.onchange = refresh
    option.append(box, el('span', null, item))
    suspects.append(option)
  }
  wizard.append(suspects, conclusion, el('p', 'fau-muted', WIZARD.note))

  const reset = el('button', 'fau-btn', labels.reset)
  reset.type = 'button'
  reset.onclick = () => {
    for (const box of wizard.querySelectorAll('input[type=checkbox]')) box.checked = false
    refresh()
  }
  wizard.append(reset)
  refresh()
  views.wizard = wizard

  // ---- 速查 ----
  const search = el('div')
  const toolbar = el('div', 'fau-toolbar')
  const input = el('input')
  input.type = 'search'
  input.placeholder = labels.searchPlaceholder
  input.setAttribute('aria-label', labels.searchAction)
  const go = el('button', 'fau-btn', labels.searchAction)
  go.type = 'button'
  const results = el('div')
  toolbar.append(input, go)
  search.append(toolbar, results)

  const runSearch = async () => {
    const query = input.value.trim()
    if (!query) return
    results.replaceChildren(el('p', 'fau-muted', labels.searching))
    try {
      const found = await ctx.rpc.call('search', { query, limit: 6 })
      results.replaceChildren()
      if (!found.matches.length) {
        results.append(el('p', 'fau-muted', labels.noMatch))
        return
      }
      for (const match of found.matches) {
        const block = el('div', 'fau-match')
        block.append(el('span', 'fau-src', `${match.docTitle}${match.section ? ` / ${match.section}` : ''} · ${labels.score} ${match.score}`))
        const pre = el('pre')
        pre.textContent = match.snippet
        block.append(pre)
        results.append(block)
      }
    } catch (error) {
      results.replaceChildren(el('p', 'fau-error', `${labels.failLoad} ${error.message}`))
    }
  }
  go.onclick = () => { void runSearch() }
  input.onkeydown = event => { if (event.key === 'Enter') void runSearch() }
  views.search = search

  buttons.library.setAttribute('aria-selected', 'true')
  for (const [id, node] of Object.entries(buttons)) if (id !== 'library') node.setAttribute('aria-selected', 'false')
  panel.append(views[active])
}

/** @param {HTMLElement} root @param {import('@ekko-studio/plugin-sdk').ClientContext} ctx */
export async function mount(root, ctx) {
  root.replaceChildren()
  mountWorkbench(root, ctx)
  return () => root.replaceChildren()
}

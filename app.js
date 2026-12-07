(() => {
  'use strict';

  const STORAGE_KEY = 'trackers_pessoal_v1';

  // Paleta reformulada baseada na imagem de referência (página 4) + tons vivazes equilibrados
  const PALETTE = [
    // Linha 1 (imagem): Cinza / Marrom / Terracota / Coral suave
    { name: 'Cinza Claro', main: '#D0D0D0', soft: '#F5F5F5' },
    { name: 'Cinza Médio', main: '#A0A0A0', soft: '#EFEFEF' },
    { name: 'Grafite', main: '#727272', soft: '#E8E8E8' },
    { name: 'Chumbo', main: '#4A4A4A', soft: '#E2E2E2' },
    { name: 'Café', main: '#6E4C3E', soft: '#ECE5E2' },
    { name: 'Caramelo Queimado', main: '#965F46', soft: '#F1E7E2' },
    { name: 'Terracota Suave', main: '#B97858', soft: '#F5EAE4' },
    { name: 'Pêssego Rosado', main: '#DFA082', soft: '#FAF0EB' },

    // Linha 2 (imagem): Vermelhos / Laranjas / Amarelos
    { name: 'Vermelho Escuro', main: '#8A2B36', soft: '#F2E2E4' },
    { name: 'Carmim', main: '#BA3645', soft: '#F7E3E5' },
    { name: 'Coral Vivo', main: '#DC5356', soft: '#FBE6E7' },
    { name: 'Salmão Pastel', main: '#EA8D88', soft: '#FDECEB' },
    { name: 'Laranja Queimado', main: '#D47B2A', soft: '#F9ECE0' },
    { name: 'Laranja Mel', main: '#EE9E38', soft: '#FDF2E3' },
    { name: 'Amarelo Solar', main: '#F6BF3B', soft: '#FEF6E2' },
    { name: 'Amarelo Pastel Vibrante', main: '#F9DE6B', soft: '#FEFAE8' },

    // Linha 3 (imagem): Verdes Oliva / Menta / Esmeralda
    { name: 'Verde Musgo', main: '#4C7A34', soft: '#E7EFE3' },
    { name: 'Verde Folha', main: '#75A448', soft: '#EDF4E6' },
    { name: 'Verde Pistache', main: '#A1C767', soft: '#F3F8EB' },
    { name: 'Verde Lima Suave', main: '#CAE08A', soft: '#F7FAEE' },
    { name: 'Verde Pinho', main: '#2B6E4E', soft: '#E2EDE8' },
    { name: 'Verde Esmeralda', main: '#459B70', soft: '#E5F3EC' },
    { name: 'Verde Menta', main: '#73C296', soft: '#ECF7F1' },
    { name: 'Água Marinha Clara', main: '#A8DEC0', soft: '#F2FAF6' },

    // Linha 4 (imagem): Azul Petróleo / Turquesa / Azuis Céu
    { name: 'Azul Petróleo Escuro', main: '#1E6B7B', soft: '#E1ECEF' },
    { name: 'Turquesa Médio', main: '#3897A8', soft: '#E4F2F5' },
    { name: 'Azul Piscina', main: '#6BBCC9', soft: '#ECF6F8' },
    { name: 'Azul Gelo', main: '#A8DBE3', soft: '#F3FAFB' },
    { name: 'Azul Marinho', main: '#244A80', soft: '#E2E8F0' },
    { name: 'Azul Royal Suave', main: '#4573B8', soft: '#E6ECF6' },
    { name: 'Azul Celeste', main: '#76A2DF', soft: '#ECF2FA' },
    { name: 'Azul Bebê', main: '#ACC9F2', soft: '#F3F7FD' },

    // Linha 5 (imagem): Índigo / Roxos / Lilases / Rosas
    { name: 'Índigo Profundo', main: '#3B357A', soft: '#E5E4EF' },
    { name: 'Roxo Ametista', main: '#6559AE', soft: '#EBE9F6' },
    { name: 'Lavanda Viva', main: '#7E57C2', soft: '#EDE4F7' },
    { name: 'Lavanda Pastel', main: '#B7B2E8', soft: '#F4F3FB' },
    { name: 'Roxo Berinjela', main: '#5D2D6E', soft: '#EAE3ED' },
    { name: 'Orquídea', main: '#8A4B9E', soft: '#F0E6F3' },
    { name: 'Lilás Rosado', main: '#B67BC7', soft: '#F5EDF8' },
    { name: 'Lilás Névoa', main: '#D7B2E3', soft: '#FAF4FC' },

    // Linha 6 (imagem): Magenta / Rosas
    { name: 'Magenta Escuro', main: '#8A2864', soft: '#F1E2EB' },
    { name: 'Framboesa', main: '#BA458B', soft: '#F7E5F0' },
    { name: 'Rosa Orquídea', main: '#DF78B3', soft: '#FBEBF4' },
    { name: 'Rosa Pétala', main: '#F2B2D6', soft: '#FDF3F9' }
  ];

  const THEME_PALETTE = [
    { name: 'Lavanda Viva', main: '#7E57C2', soft: '#EDE4F7' },
    { name: 'Roxo Ametista', main: '#6559AE', soft: '#EBE9F6' },
    { name: 'Orquídea', main: '#8A4B9E', soft: '#F0E6F3' },
    { name: 'Framboesa', main: '#BA458B', soft: '#F7E5F0' },
    { name: 'Rosa Orquídea', main: '#DF78B3', soft: '#FBEBF4' },
    { name: 'Coral Vivo', main: '#DC5356', soft: '#FBE6E7' },
    { name: 'Terracota Suave', main: '#B97858', soft: '#F5EAE4' },
    { name: 'Laranja Mel', main: '#EE9E38', soft: '#FDF2E3' },
    { name: 'Amarelo Pastel Vibrante', main: '#F9DE6B', soft: '#FEFAE8' },
    { name: 'Verde Esmeralda', main: '#459B70', soft: '#E5F3EC' },
    { name: 'Verde Menta', main: '#73C296', soft: '#ECF7F1' },
    { name: 'Turquesa Médio', main: '#3897A8', soft: '#E4F2F5' },
    { name: 'Azul Royal Suave', main: '#4573B8', soft: '#E6ECF6' },
    { name: 'Azul Celeste', main: '#76A2DF', soft: '#ECF2FA' },
    { name: 'Índigo Profundo', main: '#3B357A', soft: '#E5E4EF' },
    { name: 'Grafite', main: '#727272', soft: '#E8E8E8' }
  ];

  const QUICK_EMOJIS = ['🎯','✨','💜','💧','🥗','🍎','🏃‍♀️','🧘‍♀️','📚','💤','💰','🌿','☀️','🎨','🧹','💊','🍵','🚶‍♀️','📝','🌸','🩸','🌙'];

  const WEEKDAYS_SHORT = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  const MONTHS_PT = [
    'Janeiro','Fevereiro','Março','Abril','Maio','Junho',
    'Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'
  ];

  const MODALITIES_META = [
    { id: 'boolean', label: 'Sim / Não', suggestedViz: 'calendar' },
    { id: 'counter', label: 'Contador (+ passo)', suggestedViz: 'bar' },
    { id: 'number', label: 'Valor numérico (digitar ou slider)', suggestedViz: 'bar' },
    { id: 'timer', label: 'Cronômetro (Play / Pause)', suggestedViz: 'streak' },
    { id: 'quality', label: 'Escala de qualidade', suggestedViz: 'heatmap' },
    { id: 'heatmap', label: 'Heatmap (Mapa de calor)', suggestedViz: 'heatmap' },
    { id: 'checklist', label: 'Subtarefas (Checklist)', suggestedViz: 'calendar' },
    { id: 'abstinence', label: 'Registro negativo (Abstinência)', suggestedViz: 'streak' }
  ];

  const VISUALIZATIONS_META = [
    { id: 'calendar', label: 'Calendário por hábito (com nº do dia)' },
    { id: 'heatmap', label: 'Heatmap / Mapa de calor por faixas' },
    { id: 'ring', label: 'Anel de progresso' },
    { id: 'bar', label: 'Barra / Recipiente enchendo (baseada na meta)' },
    { id: 'streak', label: 'Streak / Corrente de dias' },
    { id: 'chart', label: 'Gráfico semanal' }
  ];

  const PLANNING_OPTIONS = [
    'Não',
    'Não tive um imprevisto',
    'Não foi por impulso',
    'Sim'
  ];

  // Fases do ciclo menstrual baseadas no diagrama de referência (página 5)
  const CYCLE_PHASES_INFO = {
    menstrual: {
      id: 'menstrual',
      name: 'Menstruação',
      emoji: '🩸',
      color: '#EE9E38',
      softBg: '#FDF2E3',
      daysLabel: 'Dias 1 a 6 do ciclo (ou dias marcados)',
      bodySummary: 'O endométrio (revestimento interno do útero) está sendo eliminado porque não houve fecundação. Os níveis de estrogênio e progesterona atingem seu ponto mais baixo no ciclo.',
      feelings: 'É comum sentir cólicas abdominais ou lombares, cansaço físico, maior necessidade de recolhimento, sensibilidade emocional e queda de energia nos primeiros dias.',
      tips: 'Priorize descanso e sono de qualidade; use bolsa de água quente no ventre; aposte em alimentos ricos em ferro e magnésio (folhas verde-escuras, feijão, cacau) e prefira movimentos suaves.'
    },
    predicted_menstrual: {
      id: 'predicted_menstrual',
      name: 'Próxima Menstruação (Prevista)',
      emoji: '🩸',
      color: '#F6C88A',
      softBg: '#FEF8EF',
      daysLabel: 'Previsão estimada para o próximo ciclo',
      bodySummary: 'Janela estimada para o início do próximo ciclo menstrual com base nas suas marcações anteriores.',
      feelings: 'Nos dias imediatamente anteriores à chegada da menstruação, pode haver leve sensação de peso no baixo-ventre, retenção de líquidos ou sensibilidade emocional.',
      tips: 'Deixe itens de higiene menstrual separados na bolsa, mantenha boa hidratação e reduza o excesso de sal e cafeína.'
    },
    folicular: {
      id: 'folicular',
      name: 'Fase Folicular',
      emoji: '🌱',
      color: '#8A4B9E',
      softBg: '#F0E6F3',
      daysLabel: 'Após a menstruação até o início do período fértil',
      bodySummary: 'O hormônio folículo-estimulante (FSH) estimula os ovários a amadurecerem folículos, enquanto o estrogênio sobe progressivamente e o endométrio volta a se espessar.',
      feelings: 'Sensação gradual de renovação, melhora na disposição física, mente mais clara e maior estabilidade emocional.',
      tips: 'Aproveite o aumento natural de energia para organizar tarefas, iniciar hábitos ou treinos mais ativos, mantendo alimentação leve e variada.'
    },
    fertile: {
      id: 'fertile',
      name: 'Período Fértil / Ovulação',
      emoji: '☀️',
      color: '#75A448',
      softBg: '#EDF4E6',
      daysLabel: 'Janela fértil (~5 dias antes até 3 dias após a ovulação)',
      bodySummary: 'O estrogênio atinge seu pico máximo, desencadeando um salto do hormônio luteinizante (LH), que libera o óvulo no dia da ovulação (em destaque). O muco cervical fica mais elástico e transparente.',
      feelings: 'Pico de vitalidade, autoconfiança, sociabilidade e libido. Algumas pessoas notam um leve desconforto pontual em um dos lados do baixo-ventre.',
      tips: 'Mantenha boa hidratação, inclua antioxidantes e fibras e aproveite o pique para atividades sociais ou exercícios que você gosta.'
    },
    luteal: {
      id: 'luteal',
      name: 'Fase Lútea',
      emoji: '🌙',
      color: '#DF78B3',
      softBg: '#FBEBF4',
      daysLabel: 'Após o período fértil até o início da próxima menstruação (~14 dias)',
      bodySummary: 'O folículo que liberou o óvulo passa a produzir progesterona em alta, preparando o útero. Se não houver gravidez, progesterona e estrogênio caem nos últimos dias, sinalizando a próxima menstruação.',
      feelings: 'A progesterona pode trazer mais sonolência, retenção de líquidos, sensibilidade nos seios, maior apetite (vontade de doces/carboidratos) e oscilações de humor (TPM).',
      tips: 'Reduza excesso de cafeína e sal para diminuir inchaço; prefira carboidratos complexos (aveia, batata-doce, banana) que ajudam na serotonina; respeite seu ritmo.'
    }
  };

  function hexToRgb(hex) {
    const clean = String(hex || '#7E57C2').replace('#', '');
    const full = clean.length === 3
      ? clean.split('').map(ch => ch + ch).join('')
      : clean.padEnd(6, '0').slice(0, 6);
    const num = parseInt(full, 16);
    return {
      r: (num >> 16) & 255,
      g: (num >> 8) & 255,
      b: num & 255
    };
  }

  function rgbToHex(r, g, b) {
    const clamp = v => Math.max(0, Math.min(255, Math.round(v)));
    return '#' + [clamp(r), clamp(g), clamp(b)].map(x => x.toString(16).padStart(2, '0')).join('');
  }

  function mixHex(hexA, hexB, weightB) {
    const a = hexToRgb(hexA);
    const b = hexToRgb(hexB);
    return rgbToHex(
      a.r * (1 - weightB) + b.r * weightB,
      a.g * (1 - weightB) + b.g * weightB,
      a.b * (1 - weightB) + b.b * weightB
    );
  }

  function getHabitColorScheme(hex) {
    const main = hex || '#7E57C2';
    const rgb = hexToRgb(main);
    const lum = (0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b) / 255;
    const darkMix = lum > 0.72 ? 0.55 : 0.28;
    return {
      main,
      dark: mixHex(main, '#1E1133', darkMix),
      soft: mixHex(main, '#FFFFFF', 0.88),
      panel: mixHex(main, '#FFFFFF', 0.95),
      border: mixHex(main, '#2F2344', 0.14),
      contrastText: lum > 0.74 ? '#2F2344' : '#FFFFFF'
    };
  }

  // Cor dinâmica para barra de progresso e calendário: mais distante da meta = mais clara; mais próxima = mais escura
  function getBarGoalColor(baseHex, pct) {
    const clamped = Math.max(0, Math.min(100, Number(pct) || 0));
    const ratio = clamped / 100;
    const lightest = mixHex(baseHex || '#7E57C2', '#FFFFFF', 0.68);
    const darkest = mixHex(baseHex || '#7E57C2', '#140826', 0.22);
    return mixHex(lightest, darkest, ratio);
  }

  function getContrastTextForHex(hex) {
    const rgb = hexToRgb(hex);
    const lum = (0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b) / 255;
    return lum > 0.68 ? '#2F2344' : '#FFFFFF';
  }

  function renderDonutSvgAndLegend(items, centerTopText, centerSubText) {
    const total = items.reduce((s, it) => s + Number(it.value || 0), 0);
    const r = 38;
    const circ = 2 * Math.PI * r;

    let accPct = 0;
    const segments = items
      .filter(it => Number(it.value || 0) > 0)
      .map(it => {
        const share = total > 0 ? Number(it.value) / total : 0;
        const len = share * circ;
        const dashOffset = -(accPct * circ);
        accPct += share;
        return `<circle cx="52" cy="52" r="${r}" fill="none" stroke="${escHtml(it.color)}" stroke-width="12"
          stroke-dasharray="${len.toFixed(2)} ${(circ - len).toFixed(2)}" stroke-dashoffset="${dashOffset.toFixed(2)}"
          transform="rotate(-90 52 52)"/>`;
      });

    return `
      <div class="donut-layout">
        <svg width="104" height="104" viewBox="0 0 104 104" style="flex-shrink:0;">
          <circle cx="52" cy="52" r="${r}" fill="none" stroke="#EDE4F7" stroke-width="12"/>
          ${segments.join('')}
          <text x="52" y="49" text-anchor="middle" font-size="11" font-weight="800" fill="#2F2344">${escHtml(centerTopText)}</text>
          <text x="52" y="62" text-anchor="middle" font-size="8.5" font-weight="700" fill="#6E5D8A">${escHtml(centerSubText)}</text>
        </svg>
        <div class="donut-legend">
          ${items.map(it => {
            const pct = total > 0 ? Math.round((Number(it.value || 0) / total) * 100) : 0;
            return `
              <div class="donut-legend-item">
                <div class="donut-legend-left">
                  <span class="donut-dot" style="background:${escHtml(it.color)};"></span>
                  <span>${escHtml(it.label)}</span>
                </div>
                <span style="font-weight:800;white-space:nowrap;">${pct}%${it.extra ? ` · ${escHtml(it.extra)}` : ''}</span>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  function renderCategoryDonutCard(title, categories, entries, totalMonthSpent) {
    const validItems = categories.map(cat => {
      const spent = entries
        .filter(e => e.type !== 'income' && Number(e.amount || 0) >= 0 && e.categoryId === cat.id)
        .reduce((s, e) => s + Number(e.amount || 0), 0);
      return { ...cat, spent };
    });

    const sumCatSpent = validItems.reduce((s, c) => s + c.spent, 0);
    const totalBudgetSum = validItems.reduce((s, c) => s + Number(c.budget || 0), 0);
    const r = 38;
    const circ = 2 * Math.PI * r;

    let accPct = 0;
    const segments = validItems
      .filter(item => item.spent > 0)
      .map(item => {
        const share = sumCatSpent > 0 ? item.spent / sumCatSpent : 0;
        const len = share * circ;
        const dashOffset = -(accPct * circ);
        accPct += share;
        return `<circle cx="52" cy="52" r="${r}" fill="none" stroke="${escHtml(item.color)}" stroke-width="12"
          stroke-dasharray="${len.toFixed(2)} ${(circ - len).toFixed(2)}" stroke-dashoffset="${dashOffset.toFixed(2)}"
          transform="rotate(-90 52 52)"/>`;
      });

    return `
      <section class="card">
        <h3 class="card-title" style="margin-bottom:12px;">${escHtml(title)}</h3>
        <div class="donut-layout">
          <svg width="104" height="104" viewBox="0 0 104 104" style="flex-shrink:0;">
            <circle cx="52" cy="52" r="${r}" fill="none" stroke="#EDE4F7" stroke-width="12"/>
            ${segments.join('')}
            <text x="52" y="49" text-anchor="middle" font-size="11" font-weight="800" fill="#2F2344">R$ ${sumCatSpent.toFixed(0)}</text>
            <text x="52" y="62" text-anchor="middle" font-size="9" font-weight="700" fill="#6E5D8A">${totalBudgetSum > 0 ? `de R$${totalBudgetSum.toFixed(0)}` : `${validItems.length} cat.`}</text>
          </svg>
          <div class="donut-legend">
            ${validItems.map(item => {
              const catBudget = Number(item.budget || 0);
              const pctOfTotal = totalMonthSpent > 0 ? Math.round((item.spent / totalMonthSpent) * 100) : 0;
              return `
                <div class="donut-legend-item">
                  <div class="donut-legend-left">
                    <span class="donut-dot" style="background:${escHtml(item.color)};"></span>
                    <span>${escHtml(item.name)}</span>
                  </div>
                  <span style="font-weight:800;white-space:nowrap;">
                    R$ ${item.spent.toFixed(2)}${catBudget > 0 ? ` / R$ ${catBudget.toFixed(2)}` : ` (${pctOfTotal}%)`}
                  </span>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </section>
    `;
  }

  function getEvolutionPeriodDates(baseDateStr, periodMode) {
    const dt = parseDateStr(baseDateStr);
    const y = dt.getFullYear();
    const m = dt.getMonth();
    if (periodMode === 'week') {
      const currentDates = getWeekDatesSundayToSaturday(baseDateStr);
      const prevStart = addDays(currentDates[0], -7);
      const prevDates = getWeekDatesSundayToSaturday(prevStart);
      return {
        label: `Semana de ${formatDateBR(currentDates[0])} a ${formatDateBR(currentDates[6])}`,
        currentDates,
        prevDates
      };
    }
    if (periodMode === 'year') {
      const currentDates = [];
      const prevDates = [];
      for (let mo = 0; mo < 12; mo++) {
        const dInM = new Date(y, mo + 1, 0).getDate();
        for (let d = 1; d <= dInM; d++) {
          currentDates.push(`${y}-${String(mo + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`);
        }
        const dInPrevM = new Date(y - 1, mo + 1, 0).getDate();
        for (let d = 1; d <= dInPrevM; d++) {
          prevDates.push(`${y - 1}-${String(mo + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`);
        }
      }
      return {
        label: `Ano de ${y}`,
        currentDates,
        prevDates
      };
    }
    const daysInM = new Date(y, m + 1, 0).getDate();
    const currentDates = [];
    for (let d = 1; d <= daysInM; d++) {
      currentDates.push(`${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`);
    }
    const prevDt = new Date(y, m - 1, 1);
    const py = prevDt.getFullYear();
    const pm = prevDt.getMonth();
    const daysInPrevM = new Date(py, pm + 1, 0).getDate();
    const prevDates = [];
    for (let d = 1; d <= daysInPrevM; d++) {
      prevDates.push(`${py}-${String(pm + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`);
    }
    return {
      label: `${MONTHS_PT[m]} ${y}`,
      currentDates,
      prevDates
    };
  }

  // Extrai o valor numérico da legenda de uma faixa de heatmap (ex: "≥10h" -> 10, "7h" -> 7, "≤4h" -> 4)
  function extractNumberFromLabel(label) {
    const match = String(label || '').replace(',', '.').match(/[\d]+(\.[\d]+)?/);
    return match ? parseFloat(match[0]) : null;
  }

  function renderHeatmapDonutInAnalysis(tracker, periodInfo) {
    const tiers = tracker.heatmapTiers || defaultHeatmapTiers(tracker.color, 4);
    const counts = tiers.map(t => ({
      id: t.id,
      label: t.label || 'Faixa',
      color: t.color,
      value: 0
    }));

    periodInfo.currentDates.forEach(dStr => {
      const tier = getHeatmapTierForDate(tracker, dStr);
      if (tier) {
        const found = counts.find(c => c.id === tier.id);
        if (found) found.value++;
      }
    });

    const totalMarked = counts.reduce((s, c) => s + c.value, 0);
    const itemsWithExtra = counts.map(c => ({
      ...c,
      extra: `${c.value}d`
    }));

    return `
      <div style="margin-top:8px;padding-top:8px;border-top:1px dashed var(--trk-border, var(--border-soft));">
        <div style="font-size:0.76rem;font-weight:800;color:var(--trk-dark, var(--purple-dark));margin-bottom:6px;">
          Distribuição no período (${totalMarked} ${totalMarked === 1 ? 'registro' : 'registros'})
        </div>
        ${totalMarked === 0
          ? `<div class="muted" style="font-size:0.8rem;">Nenhum registro de intensidade neste período.</div>`
          : renderDonutSvgAndLegend(itemsWithExtra, `${totalMarked}d`, 'registrados')
        }
      </div>
    `;
  }

  function renderTrackerPeriodAnalysis(tracker, periodInfo) {
    const isHeatmapTracker = tracker.visualization === 'heatmap' || (Array.isArray(tracker.modalities) && tracker.modalities.includes('heatmap'));

    // Para trackers representados em Heatmap: mostrar a média no período ao invés de "x dias, batendo x% da meta"
    if (isHeatmapTracker) {
      const tiers = tracker.heatmapTiers || defaultHeatmapTiers(tracker.color, 4);
      const numericValues = [];
      let registeredDays = 0;

      periodInfo.currentDates.forEach(dStr => {
        const log = getTrackerLog(tracker.id, dStr);
        const tier = getHeatmapTierForDate(tracker, dStr);
        if (tier) {
          registeredDays++;
          const numFromLabel = extractNumberFromLabel(tier.label);
          if (numFromLabel !== null) {
            numericValues.push(numFromLabel);
          } else {
            const idx = tiers.findIndex(t => t.id === tier.id);
            if (idx >= 0) numericValues.push(tiers.length - idx);
          }
        } else if (Number(log.number) > 0) {
          registeredDays++;
          numericValues.push(Number(log.number));
        } else if (Number(log.counter) > 0) {
          registeredDays++;
          numericValues.push(Number(log.counter));
        }
      });

      const unitLabel = tracker.unit ? ` ${escHtml(tracker.unit)}` : '';
      let avgSummary = '';
      if (numericValues.length > 0) {
        const avg = numericValues.reduce((s, v) => s + v, 0) / numericValues.length;
        const formattedAvg = Number.isInteger(avg) ? String(avg) : avg.toFixed(1).replace('.', ',');
        avgSummary = `Média no período: <strong>${formattedAvg}${unitLabel} por dia</strong> (${registeredDays} ${registeredDays === 1 ? 'dia registrado' : 'dias registrados'}).`;
      } else {
        avgSummary = `Média no período: <strong>sem registros</strong> neste período.`;
      }

      return `
        <div class="tracker-analysis-box">
          <div class="tracker-analysis-top">
            <span>📊 Análise por média</span>
          </div>
          <div>${avgSummary}</div>
          ${renderHeatmapDonutInAnalysis(tracker, periodInfo)}
        </div>
      `;
    }

    const totalDays = Math.max(1, periodInfo.currentDates.length);
    const doneDays = periodInfo.currentDates.filter(d => isTrackerCompletedOnDate(tracker, d)).length;
    const prevDoneDays = periodInfo.prevDates.filter(d => isTrackerCompletedOnDate(tracker, d)).length;

    const goalNum = extractGoalNumericValue(tracker);
    const pctValues = periodInfo.currentDates.map(d => getTrackerGoalPercent(tracker, d));
    const goalHitPct = goalNum > 0
      ? Math.round(pctValues.reduce((s, v) => s + v, 0) / totalDays)
      : Math.round((doneDays / totalDays) * 100);

    const delta = doneDays - prevDoneDays;
    const trendText = delta > 0
      ? `melhora (+${delta} ${delta === 1 ? 'dia' : 'dias'} vs. período anterior)`
      : delta < 0
        ? `piora (${delta} ${Math.abs(delta) === 1 ? 'dia' : 'dias'} vs. período anterior)`
        : 'estável em relação ao período anterior';

    return `
      <div class="tracker-analysis-box">
        <div class="tracker-analysis-top">
          <span>${goalHitPct}% da meta</span>
        </div>
        <div>No período o hábito foi realizado em <strong>${doneDays}</strong> ${doneDays === 1 ? 'dia' : 'dias'}, batendo <strong>${goalHitPct}%</strong> da meta — <strong>${escHtml(trendText)}</strong>.</div>
      </div>
    `;
  }

  function renderMoodEvolutionCard(periodInfo) {
    const countsMap = {};
    state.moods.forEach(m => {
      countsMap[m.id] = { id: m.id, label: `${m.emoji} ${m.name}`, color: m.color, value: 0 };
    });

    let totalMarks = 0;
    let daysWithMood = 0;
    periodInfo.currentDates.forEach(dStr => {
      const mIds = state.moodLogs[dStr]?.moodIds || [];
      if (mIds.length > 0) daysWithMood++;
      mIds.forEach(mid => {
        if (countsMap[mid]) {
          countsMap[mid].value++;
          totalMarks++;
        }
      });
    });

    const recordedItems = Object.values(countsMap)
      .filter(it => it.value > 0)
      .sort((a, b) => b.value - a.value)
      .map(it => ({ ...it, extra: `${it.value}x` }));

    const mostRecorded = recordedItems.length > 0 ? recordedItems[0] : null;
    const leastRecorded = recordedItems.length > 0 ? recordedItems[recordedItems.length - 1] : null;

    // Calendário do período selecionado (Semana, Mês ou Ano)
    let periodCalHtml = '';
    if (evolutionPeriod === 'week') {
      periodCalHtml = `
        <div class="week-strip" style="margin-bottom:14px;">
          ${periodInfo.currentDates.map((dStr, idx) => {
            const mIds = state.moodLogs[dStr]?.moodIds || [];
            const dayMoods = mIds.map(id => state.moods.find(m => m.id === id)).filter(Boolean);
            return `
              <div class="week-day-cell ${dStr === selectedDate ? 'active' : ''}" data-pick-date="${dStr}">
                <span class="week-day-name">${WEEKDAYS_SHORT[idx]}</span>
                <span class="week-day-num">${Number(dStr.split('-')[2])}</span>
                <div class="mood-dots-row">
                  ${dayMoods.map(m => `<span class="mood-dot" style="background:${escHtml(m.color)};width:9px;height:9px;" title="${escHtml(m.name)}"></span>`).join('')}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    } else if (evolutionPeriod === 'year') {
      const dt = parseDateStr(selectedDate);
      const y = dt.getFullYear();
      periodCalHtml = `
        <div class="year-months-grid" style="margin-bottom:14px;">
          ${MONTHS_PT.map((mName, mIdx) => {
            const first = new Date(y, mIdx, 1).getDay();
            const total = new Date(y, mIdx + 1, 0).getDate();
            let items = '';
            for (let b = 0; b < first; b++) items += `<div></div>`;
            for (let d = 1; d <= total; d++) {
              const dStr = `${y}-${String(mIdx + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
              const mIds = state.moodLogs[dStr]?.moodIds || [];
              const cols = mIds.map(id => state.moods.find(m => m.id === id)?.color).filter(Boolean);
              items += `
                <div class="year-day-cell" data-pick-date="${dStr}" title="${formatDateBR(dStr)}">
                  <div class="year-day-stripes">
                    ${cols.map(c => `<span style="background:${escHtml(c)};"></span>`).join('')}
                  </div>
                  <span class="year-day-num">${d}</span>
                </div>
              `;
            }
            return `
              <div class="mini-month">
                <div class="mini-month-title">${mName}</div>
                <div class="mini-month-days">${items}</div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    } else {
      const dt = parseDateStr(selectedDate);
      const y = dt.getFullYear();
      const m = dt.getMonth();
      const firstDay = new Date(y, m, 1).getDay();
      const daysInMonth = new Date(y, m + 1, 0).getDate();
      let cells = '';
      for (let i = 0; i < firstDay; i++) cells += `<div></div>`;
      for (let d = 1; d <= daysInMonth; d++) {
        const dStr = `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
        const mIds = state.moodLogs[dStr]?.moodIds || [];
        const dayMoods = mIds.map(id => state.moods.find(m => m.id === id)).filter(Boolean);
        cells += `
          <div class="month-cell ${dStr === selectedDate ? 'selected' : ''}" data-pick-date="${dStr}" style="min-height:38px;">
            <span style="font-size:0.78rem;font-weight:800;">${d}</span>
            <div class="mood-dots-row">
              ${dayMoods.map(mo => `<span class="mood-dot" style="background:${escHtml(mo.color)};width:8px;height:8px;" title="${escHtml(mo.name)}"></span>`).join('')}
            </div>
          </div>
        `;
      }
      periodCalHtml = `
        <div style="margin-bottom:14px;">
          <div class="month-grid-header">
            ${WEEKDAYS_SHORT.map(w => `<span>${w}</span>`).join('')}
          </div>
          <div class="month-grid">${cells}</div>
        </div>
      `;
    }

    return `
      <section class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">💜 Humor · ${escHtml(periodInfo.label)}</h3>
            <div class="muted">Calendário e distribuição dos sentimentos registrados no período selecionado.</div>
          </div>
          <span class="badge">${daysWithMood} ${daysWithMood === 1 ? 'dia registrado' : 'dias registrados'}</span>
        </div>

        ${periodCalHtml}

        ${totalMarks === 0
          ? `<p class="muted">Nenhum humor registrado neste período.</p>`
          : `
            ${renderDonutSvgAndLegend(recordedItems, `${totalMarks}`, totalMarks === 1 ? 'registro' : 'registros')}
            <div style="margin-top:12px;padding:10px 12px;border-radius:12px;background:#FAF6FF;border:1px solid var(--border-soft);font-size:0.86rem;display:flex;flex-direction:column;gap:4px;">
              <div>✨ <strong>Humor mais registrado no período:</strong> ${escHtml(mostRecorded.label)} (${mostRecorded.value}x)</div>
              <div>🌿 <strong>Humor menos registrado no período:</strong> ${escHtml(leastRecorded.label)} (${leastRecorded.value}x)</div>
            </div>
          `
        }
      </section>
    `;
  }

  function buildHeatmapPalette(baseHex, count = 4) {
    const n = Math.max(4, Math.min(10, Number(count) || 4));
    const strongest = mixHex(baseHex || '#7E57C2', '#140826', 0.44);
    const midHigh = mixHex(baseHex || '#7E57C2', '#1C0E30', 0.14);
    const lightest = mixHex(baseHex || '#7E57C2', '#FFFFFF', 0.66);
    const tiers = [];
    for (let i = 0; i < n; i++) {
      if (i === 0) {
        tiers.push(strongest);
      } else {
        const t = (i - 1) / Math.max(1, n - 2);
        tiers.push(mixHex(midHigh, lightest, t));
      }
    }
    return tiers;
  }

  function applyAppThemeColor(themeHex) {
    const main = themeHex || '#7E57C2';
    const dark = mixHex(main, '#1E1133', 0.38);
    const deeper = mixHex(main, '#140826', 0.56);
    const soft = mixHex(main, '#FFFFFF', 0.84);
    const hover = mixHex(main, '#FFFFFF', 0.76);
    const bgMain = mixHex(main, '#FFFFFF', 0.94);
    const borderSoft = mixHex(main, '#FFFFFF', 0.72);

    const root = document.documentElement.style;
    root.setProperty('--purple-primary', main);
    root.setProperty('--purple-dark', dark);
    root.setProperty('--purple-deeper', deeper);
    root.setProperty('--bg-soft', soft);
    root.setProperty('--bg-hover', hover);
    root.setProperty('--bg-main', bgMain);
    root.setProperty('--border-soft', borderSoft);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', main);

    const logoBg = document.getElementById('logoBgRect');
    const ringOuter = document.getElementById('logoRingOuter');
    const ringInner = document.getElementById('logoRingInner');
    const centerDot = document.getElementById('logoCenterDot');
    const arrowShaft = document.getElementById('logoArrowShaft');
    const arrowHead = document.getElementById('logoArrowHead');

    if (logoBg) logoBg.setAttribute('fill', mixHex(main, '#FFFFFF', 0.82));
    if (ringOuter) ringOuter.setAttribute('stroke', dark);
    if (ringInner) ringInner.setAttribute('stroke', main);
    if (centerDot) centerDot.setAttribute('fill', dark);
    if (arrowShaft) arrowShaft.setAttribute('stroke', deeper);
    if (arrowHead) arrowHead.setAttribute('fill', deeper);
  }

  function defaultHeatmapTiers(baseHex, count = 4) {
    const defaultLabels = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j'];
    const colors = buildHeatmapPalette(baseHex, count);
    return colors.map((color, idx) => ({
      id: uid('tier'),
      label: defaultLabels[idx] || String(idx + 1),
      color
    }));
  }

  function toDateStr(dateObj) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, '0');
    const d = String(dateObj.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function nowDateTimeLocalValue(dateStr = selectedDate) {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    return `${dateStr}T${hh}:${mm}`;
  }

  function parseDateStr(str) {
    const [y, m, d] = str.split('-').map(Number);
    return new Date(y, m - 1, d);
  }

  function addDays(dateStr, delta) {
    const dt = parseDateStr(dateStr);
    dt.setDate(dt.getDate() + delta);
    return toDateStr(dt);
  }

  function diffDays(dateStrA, dateStrB) {
    const a = parseDateStr(dateStrA);
    const b = parseDateStr(dateStrB);
    return Math.round((b.getTime() - a.getTime()) / 86400000);
  }

  function formatDateBR(dateStr) {
    const [y, m, d] = dateStr.split('-');
    return `${d}/${m}/${y}`;
  }

  function uid(prefix = 'id') {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  }

  function escHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function defaultState() {
    const foodTabId = 'tab_alimentacao';
    const refColor = '#459B70';
    return {
      version: 4,
      tabs: [
        { id: 'inicio', name: 'Início', icon: '🏠', color: '#7E57C2', softColor: '#EDE4F7', system: true },
        { id: 'todos', name: 'Todos', icon: '✨', color: '#6559AE', softColor: '#EBE9F6', system: true },
        { id: foodTabId, name: 'Alimentação', icon: '🥗', color: refColor, softColor: getHabitColorScheme(refColor).soft, system: false },
        { id: 'ciclo', name: 'Ciclo', icon: '🩸', color: '#EE9E38', softColor: '#FDF2E3', system: true },
        { id: 'financas', name: 'Finanças', icon: '💰', color: '#F6BF3B', softColor: '#FEF6E2', system: true },
        { id: 'humor', name: 'Humor', icon: '💜', color: '#8A4B9E', softColor: '#F0E6F3', system: true },
        { id: 'diario', name: 'Diário', icon: '📔', color: '#B97858', softColor: '#F5EAE4', system: true }
      ],
      trackers: [
        {
          id: 'trk_agua',
          name: 'Beber Água',
          description: 'Hidratação ao longo do dia',
          icon: '💧',
          color: '#3897A8',
          softColor: getHabitColorScheme('#3897A8').soft,
          tabId: foodTabId,
          modalities: ['counter', 'number'],
          counterStep: 200,
          unit: 'ml',
          numberMax: 3000,
          goalText: '1000',
          goalPeriod: 'Dia',
          visualization: 'bar',
          checklistItems: [],
          heatmapTiers: defaultHeatmapTiers('#3897A8', 4)
        },
        {
          id: 'trk_refeicoes',
          name: 'Refeições Equilibradas',
          description: 'Acompanhamento gentil das refeições',
          icon: '🥗',
          color: refColor,
          softColor: getHabitColorScheme(refColor).soft,
          tabId: foodTabId,
          modalities: ['checklist', 'quality'],
          counterStep: 1,
          unit: '',
          numberMax: 100,
          goalText: '3 refeições tranquilas',
          goalPeriod: 'Dia',
          visualization: 'calendar',
          checklistItems: ['Café da manhã', 'Almoço', 'Jantar'],
          heatmapTiers: defaultHeatmapTiers(refColor, 4)
        },
        {
          id: 'trk_leitura',
          name: 'Leitura',
          description: 'Páginas ou minutos lidos',
          icon: '📚',
          color: '#7E57C2',
          softColor: getHabitColorScheme('#7E57C2').soft,
          tabId: '',
          modalities: ['boolean', 'timer'],
          counterStep: 1,
          unit: 'min',
          numberMax: 120,
          goalText: '20 min por dia',
          goalPeriod: 'Semana',
          visualization: 'streak',
          checklistItems: [],
          heatmapTiers: defaultHeatmapTiers('#7E57C2', 4)
        }
      ],
      logs: {},
      moods: [
        { id: 'mood_calma', name: 'Calma', emoji: '🌿', color: '#459B70' },
        { id: 'mood_feliz', name: 'Feliz', emoji: '☀️', color: '#F6BF3B' },
        { id: 'mood_grata', name: 'Grata', emoji: '💜', color: '#7E57C2' },
        { id: 'mood_cansada', name: 'Cansada', emoji: '🌙', color: '#4573B8' },
        { id: 'mood_ansiosa', name: 'Ansiosa', emoji: '🌀', color: '#EE9E38' },
        { id: 'mood_triste', name: 'Triste', emoji: '🌧️', color: '#3897A8' }
      ],
      moodLogs: {},
      cycleLogs: {},
      appThemeColor: '#7E57C2',
      finance: {
        monthlyBudget: 2500,
        categories: [
          { id: 'cat_mercado', name: 'Mercado', color: '#459B70', budget: 800 },
          { id: 'cat_delivery', name: 'Delivery / Comer fora', color: '#EE9E38', budget: 400 },
          { id: 'cat_transporte', name: 'Transporte', color: '#4573B8', budget: 350 },
          { id: 'cat_lazer', name: 'Lazer', color: '#8A4B9E', budget: 300 },
          { id: 'cat_outros', name: 'Outros', color: '#7E57C2', budget: 650 }
        ],
        planningOptions: [...PLANNING_OPTIONS],
        entries: []
      },
      diary: {},
      foodJournal: [],
      foodDailyNotes: {}
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const init = defaultState();
        saveState(init);
        return init;
      }
      const parsed = JSON.parse(raw);
      const base = defaultState();
      const appThemeColor = parsed.appThemeColor || base.appThemeColor || '#7E57C2';

      // Remove a aba separada 'evolucao' (agora fundida na aba Início) e garante a aba 'ciclo'
      let tabs = Array.isArray(parsed.tabs) && parsed.tabs.length
        ? parsed.tabs.filter(t => t.id !== 'evolucao')
        : [...base.tabs];

      if (!tabs.some(t => t.id === 'ciclo')) {
        const cicloTab = { id: 'ciclo', name: 'Ciclo', icon: '🩸', color: '#EE9E38', softColor: '#FDF2E3', system: true };
        const finIdx = tabs.findIndex(t => t.id === 'financas');
        if (finIdx >= 0) tabs.splice(finIdx, 0, cicloTab);
        else tabs.push(cicloTab);
      }

      const mergedTrackers = Array.isArray(parsed.trackers)
        ? parsed.trackers.map(t => ({
            ...t,
            counterStep: Number(t.counterStep) > 0 ? Number(t.counterStep) : 1,
            heatmapTiers: Array.isArray(t.heatmapTiers) && t.heatmapTiers.length >= 4
              ? t.heatmapTiers.slice(0, 10)
              : defaultHeatmapTiers(t.color || '#7E57C2', 4)
          }))
        : base.trackers;

      return {
        ...base,
        ...parsed,
        tabs,
        trackers: mergedTrackers,
        logs: parsed.logs || {},
        moods: Array.isArray(parsed.moods) && parsed.moods.length ? parsed.moods : base.moods,
        moodLogs: parsed.moodLogs || {},
        cycleLogs: parsed.cycleLogs || {},
        appThemeColor,
        finance: {
          ...base.finance,
          ...(parsed.finance || {}),
          categories: parsed.finance?.categories?.length ? parsed.finance.categories : base.finance.categories,
          planningOptions: parsed.finance?.planningOptions?.length ? parsed.finance.planningOptions : base.finance.planningOptions,
          entries: Array.isArray(parsed.finance?.entries) ? parsed.finance.entries : []
        },
        diary: parsed.diary || {},
        foodJournal: Array.isArray(parsed.foodJournal) ? parsed.foodJournal : [],
        foodDailyNotes: parsed.foodDailyNotes && typeof parsed.foodDailyNotes === 'object' ? parsed.foodDailyNotes : {}
      };
    } catch (e) {
      console.error('Erro ao ler dados:', e);
      return defaultState();
    }
  }

  function saveState(nextState) {
    state = nextState;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  let state = loadState();
  let activeTabId = 'inicio';
  let selectedDate = toDateStr(new Date());
  let moodCalendarView = 'month';
  let evolutionPeriod = 'month';
  let moodViewYear = new Date().getFullYear();
  let moodViewMonth = new Date().getMonth();
  let homeCalYear = new Date().getFullYear();
  let homeCalMonth = new Date().getMonth();
  let finCalYear = new Date().getFullYear();
  let finCalMonth = new Date().getMonth();
  let cycleCalYear = new Date().getFullYear();
  let cycleCalMonth = new Date().getMonth();

  const trackerPanoramaState = {};

  function getTrackerPanorama(trackerId) {
    const dt = parseDateStr(selectedDate);
    if (!trackerPanoramaState[trackerId]) {
      trackerPanoramaState[trackerId] = {
        open: false,
        mode: 'month',
        year: dt.getFullYear(),
        month: dt.getMonth()
      };
    }
    return trackerPanoramaState[trackerId];
  }

  let toastTimeout = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => el.classList.add('hidden'), 2800);
  }

  function openModal(html) {
    const backdrop = document.getElementById('modalBackdrop');
    const card = document.getElementById('modalCard');
    card.innerHTML = html;
    backdrop.classList.remove('hidden');
  }

  function closeModal() {
    document.getElementById('modalBackdrop').classList.add('hidden');
  }

  document.getElementById('modalBackdrop').addEventListener('click', (e) => {
    if (e.target.id === 'modalBackdrop') closeModal();
  });

  function setSelectedDate(dateStr) {
    selectedDate = dateStr;
    const dt = parseDateStr(dateStr);
    moodViewYear = dt.getFullYear();
    moodViewMonth = dt.getMonth();
    homeCalYear = dt.getFullYear();
    homeCalMonth = dt.getMonth();
    finCalYear = dt.getFullYear();
    finCalMonth = dt.getMonth();
    cycleCalYear = dt.getFullYear();
    cycleCalMonth = dt.getMonth();
    Object.values(trackerPanoramaState).forEach(st => {
      st.year = dt.getFullYear();
      st.month = dt.getMonth();
    });
    renderAll();
  }

  function updateTopDatePill() {
    const today = toDateStr(new Date());
    const btn = document.getElementById('currentDateBtn');
    if (selectedDate === today) {
      btn.textContent = `Hoje · ${formatDateBR(selectedDate)}`;
      btn.classList.remove('is-past');
    } else {
      btn.textContent = `📅 ${formatDateBR(selectedDate)}`;
      btn.classList.add('is-past');
    }
  }

  function renderTabsBar() {
    const bar = document.getElementById('tabsBar');
    bar.innerHTML = state.tabs.map(tab => {
      const isActive = tab.id === activeTabId;
      return `
        <button type="button"
          class="tab-chip ${isActive ? 'active' : ''}"
          data-tab-id="${escHtml(tab.id)}"
          style="--tab-bg:${escHtml(tab.softColor || '#EDE4F7')}; --tab-accent:${escHtml(tab.color || '#7E57C2')}">
          <span class="tab-dot"></span>
          <span>${escHtml(tab.icon || '📌')} ${escHtml(tab.name)}</span>
        </button>
      `;
    }).join('');

    bar.querySelectorAll('.tab-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        activeTabId = btn.dataset.tabId;
        renderAll();
      });
    });
  }

  function getTrackerLog(trackerId, dateStr = selectedDate) {
    return (state.logs[dateStr] && state.logs[dateStr][trackerId]) || {};
  }

  function updateTrackerLog(trackerId, updater, dateStr = selectedDate) {
    const next = { ...state, logs: { ...state.logs } };
    next.logs[dateStr] = { ...(next.logs[dateStr] || {}) };
    const prevLog = next.logs[dateStr][trackerId] || {};
    next.logs[dateStr][trackerId] = updater({ ...prevLog });
    saveState(next);
    renderMain();
  }

  function getTrackerGoalSummary(tracker) {
    const period = tracker.goalPeriod || 'Dia';
    const mode = tracker.goalMode || 'count';
    const amt = Number(tracker.goalAmount || 0);
    const unit = tracker.goalTimeUnit || (period === 'Dia' ? 'horas' : 'dias');
    const fixedDays = Array.isArray(tracker.goalFixedDays) ? tracker.goalFixedDays : [];

    if (period === 'Semana' && mode === 'fixed_days' && fixedDays.length > 0) {
      const names = fixedDays.map(idx => WEEKDAYS_SHORT[Number(idx)] || '').filter(Boolean);
      return `${names.join(', ')} (${period})`;
    }
    if (amt > 0) {
      return `${amt} ${unit} (${period})`;
    }
    if (tracker.goalText) {
      return `${tracker.goalText} (${period})`;
    }
    return '';
  }

  function extractGoalNumericValue(tracker) {
    if (Number(tracker.goalAmount) > 0) return Number(tracker.goalAmount);
    if (tracker.goalPeriod === 'Semana' && tracker.goalMode === 'fixed_days' && Array.isArray(tracker.goalFixedDays) && tracker.goalFixedDays.length > 0) {
      return tracker.goalFixedDays.length;
    }
    const raw = String(tracker.goalText || '').trim().replace(',', '.');
    const match = raw.match(/[\d]+(\.[\d]+)?/);
    return match ? parseFloat(match[0]) : 0;
  }

  function getTrackerCurrentNumericAmount(tracker, log) {
    if (tracker.modalities.includes('number')) return Number(log.number || 0);
    if (tracker.modalities.includes('counter')) return Number(log.counter || 0);
    return 0;
  }

  // Retorna fração de subtarefas concluídas (0 a 1) quando o tracker usa checklist
  function getChecklistCompletionRatio(tracker, dateStr) {
    if (!tracker.modalities.includes('checklist') || !Array.isArray(tracker.checklistItems) || tracker.checklistItems.length === 0) {
      return null;
    }
    const log = getTrackerLog(tracker.id, dateStr);
    const checks = log.checklist || {};
    const total = tracker.checklistItems.length;
    const done = tracker.checklistItems.filter((_, idx) => !!checks[idx]).length;
    return done / total;
  }

  function isTrackerCompletedOnDate(tracker, dateStr) {
    const log = getTrackerLog(tracker.id, dateStr);
    if (!log || Object.keys(log).length === 0) {
      if (tracker.modalities.includes('abstinence') && tracker.modalities.length === 1) {
        return true;
      }
      return false;
    }
    if (log.heatmapTierId) return true;
    if (tracker.modalities.includes('abstinence') && log.abstinenceBroken === true) return false;
    if (tracker.modalities.includes('boolean') && log.boolean) return true;
    if (tracker.modalities.includes('counter') && (log.counter || 0) > 0) return true;
    if (tracker.modalities.includes('number') && (log.number || 0) > 0) return true;
    if (tracker.modalities.includes('timer') && ((log.timerSec || 0) > 0 || log.timerRunningSince)) return true;
    if (tracker.modalities.includes('quality') && log.quality) return true;
    if (tracker.modalities.includes('checklist') && log.checklist && Object.values(log.checklist).some(Boolean)) return true;
    if (tracker.modalities.includes('abstinence') && log.abstinenceBroken !== true) return true;
    return false;
  }

  function getTrackerGoalPercent(tracker, dateStr = selectedDate) {
    const period = tracker.goalPeriod || 'Dia';
    const mode = tracker.goalMode || 'count';
    const amt = Number(tracker.goalAmount || 0);
    const timeUnit = tracker.goalTimeUnit || (period === 'Dia' ? 'horas' : 'dias');
    const fixedDays = Array.isArray(tracker.goalFixedDays) ? tracker.goalFixedDays.map(Number) : [];

    if (period === 'Semana' && mode === 'fixed_days' && fixedDays.length > 0) {
      const weekDates = getWeekDatesSundayToSaturday(dateStr);
      const targetDates = weekDates.filter(d => fixedDays.includes(parseDateStr(d).getDay()));
      const hit = targetDates.filter(d => isTrackerCompletedOnDate(tracker, d)).length;
      return Math.round((hit / Math.max(1, targetDates.length)) * 100);
    }

    if (period !== 'Dia' && amt > 0) {
      let periodDates = [];
      const dt = parseDateStr(dateStr);
      const y = dt.getFullYear();
      const m = dt.getMonth();
      if (period === 'Semana') {
        periodDates = getWeekDatesSundayToSaturday(dateStr);
      } else if (period === 'Mês') {
        const totalD = new Date(y, m + 1, 0).getDate();
        for (let d = 1; d <= totalD; d++) {
          periodDates.push(`${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`);
        }
      } else if (period === 'Ano') {
        for (let mo = 0; mo < 12; mo++) {
          const totalD = new Date(y, mo + 1, 0).getDate();
          for (let d = 1; d <= totalD; d++) {
            periodDates.push(`${y}-${String(mo + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`);
          }
        }
      }

      if (timeUnit === 'meses' && period === 'Ano') {
        let activeMonths = 0;
        for (let mo = 0; mo < 12; mo++) {
          const prefix = `${y}-${String(mo + 1).padStart(2, '0')}-`;
          if (periodDates.some(d => d.startsWith(prefix) && isTrackerCompletedOnDate(tracker, d))) {
            activeMonths++;
          }
        }
        return Math.round((activeMonths / amt) * 100);
      }

      if (timeUnit === 'dias') {
        const doneCount = periodDates.filter(d => isTrackerCompletedOnDate(tracker, d)).length;
        return Math.round((doneCount / amt) * 100);
      }

      const sumVal = periodDates.reduce((acc, d) => {
        const l = getTrackerLog(tracker.id, d);
        if (timeUnit === 'horas') {
          const fromTimer = getEffectiveTimerSec(l) / 3600;
          const fromNum = getTrackerCurrentNumericAmount(tracker, l);
          return acc + (fromNum > 0 ? fromNum : fromTimer);
        }
        if (timeUnit === 'minutos') {
          const fromTimer = getEffectiveTimerSec(l) / 60;
          const fromNum = getTrackerCurrentNumericAmount(tracker, l);
          return acc + (fromNum > 0 ? fromNum : fromTimer);
        }
        return acc + getTrackerCurrentNumericAmount(tracker, l);
      }, 0);
      return Math.round((sumVal / amt) * 100);
    }

    const log = getTrackerLog(tracker.id, dateStr);
    if (period === 'Dia' && amt > 0 && (timeUnit === 'horas' || timeUnit === 'minutos')) {
      const divisor = timeUnit === 'horas' ? 3600 : 60;
      const fromTimer = getEffectiveTimerSec(log) / divisor;
      const fromNum = getTrackerCurrentNumericAmount(tracker, log);
      const val = fromNum > 0 ? fromNum : fromTimer;
      return Math.round((val / amt) * 100);
    }

    const goalNum = extractGoalNumericValue(tracker);

    if (goalNum > 0 && (tracker.modalities.includes('number') || tracker.modalities.includes('counter'))) {
      const currentVal = getTrackerCurrentNumericAmount(tracker, log);
      return Math.round((currentVal / goalNum) * 100);
    }

    if (tracker.modalities.includes('checklist') && tracker.checklistItems?.length) {
      const done = tracker.checklistItems.filter((_, idx) => log.checklist && log.checklist[idx]).length;
      return Math.round((done / tracker.checklistItems.length) * 100);
    }

    if (tracker.modalities.includes('quality') && log.quality) {
      return Math.round((Number(log.quality) / 5) * 100);
    }

    return isTrackerCompletedOnDate(tracker, dateStr) ? 100 : 0;
  }

  function computeStreak(tracker, upToDateStr = selectedDate) {
    let streak = 0;
    let cursor = upToDateStr;
    for (let i = 0; i < 365; i++) {
      if (isTrackerCompletedOnDate(tracker, cursor)) {
        streak++;
        cursor = addDays(cursor, -1);
      } else {
        break;
      }
    }
    return streak;
  }

  function formatSeconds(sec) {
    const s = Math.floor(sec || 0);
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = s % 60;
    if (h > 0) return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(r).padStart(2,'0')}`;
    return `${String(m).padStart(2,'0')}:${String(r).padStart(2,'0')}`;
  }

  function getEffectiveTimerSec(log) {
    let total = Number(log.timerSec || 0);
    if (log.timerRunningSince) {
      total += Math.floor((Date.now() - log.timerRunningSince) / 1000);
    }
    return total;
  }

  function getHeatmapTierForDate(tracker, dateStr) {
    const tiers = tracker.heatmapTiers || defaultHeatmapTiers(tracker.color, 4);
    const log = getTrackerLog(tracker.id, dateStr);
    if (log.heatmapTierId) {
      const found = tiers.find(t => t.id === log.heatmapTierId);
      if (found) return found;
    }
    if (log.quality && tiers.length > 0) {
      const idx = Math.max(0, Math.min(tiers.length - 1, tiers.length - Number(log.quality)));
      return tiers[idx];
    }
    return null;
  }

  // Retorna estilo visual do dia no calendário (suporta heatmap, barra gradual por meta e preenchimento parcial de checklist!)
  function getTrackerDayVisualStyle(tracker, dateStr, scheme) {
    const viz = tracker.visualization || 'calendar';
    const isHeatmap = viz === 'heatmap' || (Array.isArray(tracker.modalities) && tracker.modalities.includes('heatmap'));

    if (isHeatmap) {
      const tier = getHeatmapTierForDate(tracker, dateStr);
      if (tier) {
        return {
          done: true,
          style: `background:${escHtml(tier.color)};color:${getContrastTextForHex(tier.color)};`
        };
      }
    }

    // Se for representação por barra, a cor no calendário acompanha a mesma tonalidade gradual da barra conforme a proximidade da meta
    if (viz === 'bar' && isTrackerCompletedOnDate(tracker, dateStr)) {
      const dayPct = getTrackerGoalPercent(tracker, dateStr);
      const gradColor = getBarGoalColor(scheme.main, dayPct);
      return {
        done: true,
        style: `background:${escHtml(gradColor)};color:${getContrastTextForHex(gradColor)};`
      };
    }

    // Se tiver subtarefas (checklist), preencher parcialmente o quadradinho de baixo para cima conforme a fração concluída
    const checkRatio = getChecklistCompletionRatio(tracker, dateStr);
    if (checkRatio !== null && checkRatio > 0 && checkRatio < 1) {
      const fillPct = Math.round(checkRatio * 100);
      const softBg = escHtml(scheme.soft);
      const mainCol = escHtml(scheme.main);
      const textCol = fillPct >= 55 ? escHtml(scheme.contrastText) : escHtml(scheme.dark);
      return {
        done: true,
        partial: true,
        style: `background:linear-gradient(to top, ${mainCol} 0%, ${mainCol} ${fillPct}%, ${softBg} ${fillPct}%, ${softBg} 100%);color:${textCol};border-color:${mainCol};`
      };
    }

    if (isTrackerCompletedOnDate(tracker, dateStr)) {
      return {
        done: true,
        style: `background:${escHtml(scheme.main)};color:${escHtml(scheme.contrastText)};`
      };
    }

    return { done: false, style: '' };
  }

  function renderTrackerCalendarPanorama(tracker) {
    const scheme = getHabitColorScheme(tracker.color);
    const pan = getTrackerPanorama(tracker.id);

    let bodyHtml = '';
    if (pan.open) {
      if (pan.mode === 'year') {
        bodyHtml = `
          <div>
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
              <button type="button" class="icon-btn" style="width:26px;height:26px;font-size:0.85rem;" data-pan-prev="${tracker.id}">‹</button>
              <strong style="font-size:0.82rem;color:${escHtml(scheme.dark)};">${pan.year}</strong>
              <button type="button" class="icon-btn" style="width:26px;height:26px;font-size:0.85rem;" data-pan-next="${tracker.id}">›</button>
            </div>
            <div class="tracker-year-grid">
              ${MONTHS_PT.map((mName, mIdx) => {
                const first = new Date(pan.year, mIdx, 1).getDay();
                const total = new Date(pan.year, mIdx + 1, 0).getDate();
                let items = '';
                for (let b = 0; b < first; b++) items += `<div></div>`;
                for (let d = 1; d <= total; d++) {
                  const dStr = `${pan.year}-${String(mIdx + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
                  const vis = getTrackerDayVisualStyle(tracker, dStr, scheme);
                  items += `
                    <div class="tracker-year-day ${vis.done ? 'done' : ''} ${dStr === selectedDate ? 'is-selected' : ''}"
                         data-pick-date="${dStr}"
                         title="${formatDateBR(dStr)}"
                         style="${vis.style}">
                      ${d}
                    </div>
                  `;
                }
                return `
                  <div class="tracker-mini-month">
                    <div class="tracker-mini-month-title">${mName.slice(0, 3)}</div>
                    <div class="tracker-mini-month-days">${items}</div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `;
      } else {
        const firstDay = new Date(pan.year, pan.month, 1).getDay();
        const daysInMonth = new Date(pan.year, pan.month + 1, 0).getDate();
        let squares = '';
        for (let b = 0; b < firstDay; b++) squares += `<div></div>`;
        for (let day = 1; day <= daysInMonth; day++) {
          const dStr = `${pan.year}-${String(pan.month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
          const vis = getTrackerDayVisualStyle(tracker, dStr, scheme);
          squares += `
            <div class="habit-square ${vis.done ? 'done' : ''} ${dStr === selectedDate ? 'is-selected-day' : ''}"
                 data-pick-date="${dStr}"
                 style="${vis.style}">
              ${day}
            </div>
          `;
        }
        bodyHtml = `
          <div>
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
              <button type="button" class="icon-btn" style="width:26px;height:26px;font-size:0.85rem;" data-pan-prev="${tracker.id}">‹</button>
              <strong style="font-size:0.82rem;color:${escHtml(scheme.dark)};">${MONTHS_PT[pan.month]} ${pan.year}</strong>
              <button type="button" class="icon-btn" style="width:26px;height:26px;font-size:0.85rem;" data-pan-next="${tracker.id}">›</button>
            </div>
            <div class="month-grid-header" style="margin-bottom:2px;">
              ${WEEKDAYS_SHORT.map(w => `<span style="font-size:0.65rem;">${w[0]}</span>`).join('')}
            </div>
            <div class="habit-squares-grid">${squares}</div>
          </div>
        `;
      }
    }

    return `
      <div class="tracker-panorama-box">
        <div class="tracker-panorama-header">
          <button type="button" class="btn btn-sm"
            data-toggle-panorama="${tracker.id}"
            style="background:${pan.open ? escHtml(scheme.main) : escHtml(scheme.soft)};color:${pan.open ? escHtml(scheme.contrastText) : escHtml(scheme.dark)};padding:5px 10px;font-size:0.76rem;">
            📅 ${pan.open ? 'Ocultar panorama' : 'Panorama em calendário'}
          </button>
          ${pan.open ? `
            <div class="mini-pill-group">
              <button type="button" class="mini-pill-btn ${pan.mode === 'month' ? 'active' : ''}" data-pan-mode="month" data-id="${tracker.id}">Mês</button>
              <button type="button" class="mini-pill-btn ${pan.mode === 'year' ? 'active' : ''}" data-pan-mode="year" data-id="${tracker.id}">Ano todo</button>
            </div>
          ` : ''}
        </div>
        ${bodyHtml}
      </div>
    `;
  }

  function renderTrackerVisualization(tracker, includePanorama = true, forceOpenPanorama = false) {
    const scheme = getHabitColorScheme(tracker.color);
    const pct = getTrackerGoalPercent(tracker, selectedDate);
    const visualWidthPct = Math.max(0, Math.min(100, pct));
    const viz = tracker.visualization || 'calendar';

    if (forceOpenPanorama) {
      const pan = getTrackerPanorama(tracker.id);
      pan.open = true;
    }

    const panoramaHtml = includePanorama ? renderTrackerCalendarPanorama(tracker) : '';

    if (viz === 'ring') {
      const r = 26;
      const c = 2 * Math.PI * r;
      const offset = c * (1 - visualWidthPct / 100);
      return `
        <div class="viz-box" style="display:flex;align-items:center;gap:12px;">
          <svg width="66" height="66" viewBox="0 0 66 66">
            <circle cx="33" cy="33" r="${r}" fill="none" stroke="${escHtml(scheme.soft)}" stroke-width="8"/>
            <circle cx="33" cy="33" r="${r}" fill="none" stroke="${escHtml(scheme.main)}" stroke-width="8"
              stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}"
              stroke-linecap="round" transform="rotate(-90 33 33)"/>
            <text x="33" y="37" text-anchor="middle" font-size="12" font-weight="800" fill="${escHtml(scheme.dark)}">${pct}%</text>
          </svg>
          <div>
            <div style="font-weight:800;font-size:0.9rem;color:${escHtml(scheme.dark)};">Progresso${pct > 100 ? ' · Meta superada!' : ''}</div>
            <div class="muted">${getTrackerGoalSummary(tracker) ? `Meta: ${escHtml(getTrackerGoalSummary(tracker))}` : 'Acompanhamento visual'}</div>
          </div>
        </div>
        ${panoramaHtml}
      `;
    }

    if (viz === 'bar') {
      const exceeded = pct > 100;
      const barDynamicColor = getBarGoalColor(scheme.main, pct);
      return `
        <div class="viz-box">
          <div style="display:flex;justify-content:space-between;font-size:0.82rem;font-weight:800;color:${escHtml(scheme.dark)};margin-bottom:4px;">
            <span>${getTrackerGoalSummary(tracker) ? `Meta: ${escHtml(getTrackerGoalSummary(tracker))}` : 'Progresso'}</span>
            <span>${pct}%${exceeded ? ' ✨' : ''}</span>
          </div>
          <div class="progress-bar-track">
            <div class="progress-bar-fill" style="width:${visualWidthPct}%;background:${escHtml(barDynamicColor)};"></div>
          </div>
        </div>
        ${panoramaHtml}
      `;
    }

    if (viz === 'streak') {
      const streak = computeStreak(tracker, selectedDate);
      const weekDates = getWeekDatesSundayToSaturday(selectedDate);
      return `
        <div class="viz-box">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
            <span style="font-weight:800;color:${escHtml(scheme.dark)};">🔥 ${streak} ${streak === 1 ? 'dia seguido' : 'dias seguidos'}</span>
            <span class="muted">Semana (Dom–Sáb)</span>
          </div>
          <div class="week-strip">
            ${weekDates.map(dStr => {
              const vis = getTrackerDayVisualStyle(tracker, dStr, scheme);
              const dayNum = Number(dStr.split('-')[2]);
              return `
                <div class="habit-square ${vis.done ? 'done' : ''} ${dStr === selectedDate ? 'is-selected-day' : ''}"
                     data-pick-date="${dStr}"
                     style="${vis.style}">
                  ${dayNum}
                </div>
              `;
            }).join('')}
          </div>
        </div>
        ${panoramaHtml}
      `;
    }

    if (viz === 'chart') {
      const weekDates = getWeekDatesSundayToSaturday(selectedDate);
      return `
        <div class="viz-box">
          <div class="muted" style="margin-bottom:6px;">Semana (Dom–Sáb)</div>
          <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:6px;align-items:end;height:64px;">
            ${weekDates.map((dStr, i) => {
              const pVal = getTrackerGoalPercent(tracker, dStr);
              const h = Math.max(10, Math.min(48, Math.round((Math.min(100, pVal) / 100) * 46)));
              return `
                <div style="display:flex;flex-direction:column;align-items:center;gap:3px;cursor:pointer;" data-pick-date="${dStr}">
                  <div style="width:100%;max-width:22px;height:${h}px;border-radius:6px;background:${pVal > 0 ? escHtml(scheme.main) : escHtml(scheme.soft)};"></div>
                  <span style="font-size:0.68rem;font-weight:800;color:${escHtml(scheme.dark)};">${WEEKDAYS_SHORT[i][0]}</span>
                </div>
              `;
            }).join('')}
          </div>
        </div>
        ${panoramaHtml}
      `;
    }

    // Calendário mensal alinhado corretamente ao dia da semana oficial (ex: Dez 2026 começa na Terça!)
    const dt = parseDateStr(selectedDate);
    const y = dt.getFullYear();
    const m = dt.getMonth();
    const firstWeekday = new Date(y, m, 1).getDay();
    const daysInMonth = new Date(y, m + 1, 0).getDate();
    const tiers = tracker.heatmapTiers || defaultHeatmapTiers(scheme.main, 4);
    const activeTierId = getTrackerLog(tracker.id, selectedDate).heatmapTierId || '';

    const squares = [];
    for (let b = 0; b < firstWeekday; b++) {
      squares.push(`<div></div>`);
    }
    for (let day = 1; day <= daysInMonth; day++) {
      const dStr = `${y}-${String(m + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const vis = getTrackerDayVisualStyle(tracker, dStr, scheme);
      const extraEmptyClass = (!vis.done && viz === 'heatmap') ? 'heatmap-empty' : '';
      squares.push(`
        <div class="habit-square ${vis.done ? 'done' : extraEmptyClass} ${dStr === selectedDate ? 'is-selected-day' : ''}"
             data-pick-date="${dStr}"
             style="${vis.style}">
          ${day}
        </div>
      `);
    }

    const heatmapPickerHtml = viz === 'heatmap'
      ? `
        <div style="margin-bottom:8px;">
          <div class="muted" style="font-size:0.78rem;margin-bottom:5px;">Escolha a faixa do dia (${formatDateBR(selectedDate)}):</div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            ${tiers.map(tier => {
              const isSel = activeTierId === tier.id;
              return `
                <button type="button" class="heatmap-pick-btn ${isSel ? 'active' : ''}"
                  data-action="pick-heatmap-tier" data-id="${tracker.id}" data-tier-id="${escHtml(tier.id)}"
                  style="background:${escHtml(tier.color)};color:${getContrastTextForHex(tier.color)};">
                  <span>${escHtml(tier.label || '•')}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      `
      : '';

    return `
      <div class="viz-box">
        ${heatmapPickerHtml}
        <div style="font-size:0.74rem;font-weight:800;color:${escHtml(scheme.dark)};margin-bottom:4px;text-align:center;">
          ${MONTHS_PT[m]} ${y}
        </div>
        <div class="month-grid-header" style="margin-bottom:2px;">
          ${WEEKDAYS_SHORT.map(w => `<span style="font-size:0.65rem;">${w[0]}</span>`).join('')}
        </div>
        <div class="habit-squares-grid">${squares.join('')}</div>
      </div>
      ${panoramaHtml}
    `;
  }

  function renderTrackerCard(tracker) {
    const log = getTrackerLog(tracker.id, selectedDate);
    const tabObj = state.tabs.find(t => t.id === tracker.tabId);
    const scheme = getHabitColorScheme(tracker.color || tabObj?.color || '#7E57C2');
    const step = Number(tracker.counterStep) > 0 ? Number(tracker.counterStep) : 1;

    const controlsHtml = tracker.modalities.map(mod => {
      if (mod === 'boolean') {
        const checked = !!log.boolean;
        return `
          <div class="control-row">
            <span style="color:${escHtml(scheme.dark)};font-weight:700;">Concluído no dia</span>
            <button type="button" class="btn btn-sm"
              data-action="toggle-bool" data-id="${tracker.id}"
              style="background:${checked ? escHtml(scheme.main) : escHtml(scheme.soft)};color:${checked ? escHtml(scheme.contrastText) : escHtml(scheme.dark)};">
              ${checked ? '✓ Sim' : 'Marcar Sim'}
            </button>
          </div>
        `;
      }
      if (mod === 'counter') {
        const count = Number(log.counter || 0);
        return `
          <div class="control-row">
            <span style="color:${escHtml(scheme.dark)};">Total: <strong>${count}</strong> ${escHtml(tracker.unit || '')}</span>
            <div style="display:flex;gap:6px;">
              <button type="button" class="btn btn-sm" data-action="counter-dec" data-id="${tracker.id}"
                style="background:${escHtml(scheme.soft)};color:${escHtml(scheme.dark)};">-${step}</button>
              <button type="button" class="btn btn-sm" data-action="counter-inc" data-id="${tracker.id}"
                style="background:${escHtml(scheme.main)};color:${escHtml(scheme.contrastText)};">+${step}</button>
            </div>
          </div>
        `;
      }
      if (mod === 'number') {
        const val = Number(log.number || 0);
        const max = Number(tracker.numberMax || 100);
        return `
          <div>
            <div class="control-row" style="margin-bottom:4px;">
              <span style="color:${escHtml(scheme.dark)};font-weight:700;">Valor (${escHtml(tracker.unit || 'un.')})</span>
              <input type="number" step="any" value="${val}" data-action="number-input" data-id="${tracker.id}"
                style="width:96px;padding:5px 8px;border-color:${escHtml(scheme.border)};" />
            </div>
            <input type="range" min="0" max="${max}" value="${Math.min(val, max)}" data-action="number-slider" data-id="${tracker.id}"
              style="width:100%;accent-color:${escHtml(scheme.main)};" />
          </div>
        `;
      }
      if (mod === 'timer') {
        const running = !!log.timerRunningSince;
        const sec = getEffectiveTimerSec(log);
        return `
          <div class="control-row">
            <span style="color:${escHtml(scheme.dark)};">⏱️ <strong class="timer-display" data-timer-tracker="${tracker.id}">${formatSeconds(sec)}</strong></span>
            <div style="display:flex;gap:6px;">
              <button type="button" class="btn btn-sm" data-action="timer-toggle" data-id="${tracker.id}"
                style="background:${escHtml(scheme.main)};color:${escHtml(scheme.contrastText)};">
                ${running ? 'Pausar' : 'Iniciar'}
              </button>
              <button type="button" class="btn btn-sm" data-action="timer-reset" data-id="${tracker.id}"
                style="background:${escHtml(scheme.soft)};color:${escHtml(scheme.dark)};">Zerar</button>
            </div>
          </div>
        `;
      }
      if (mod === 'quality') {
        const q = Number(log.quality || 0);
        const levels = [
          { v: 1, icon: '😟' },
          { v: 2, icon: '😐' },
          { v: 3, icon: '🙂' },
          { v: 4, icon: '😊' },
          { v: 5, icon: '🤩' }
        ];
        return `
          <div class="control-row">
            <span style="color:${escHtml(scheme.dark)};font-weight:700;">Qualidade</span>
            <div style="display:flex;gap:4px;">
              ${levels.map(l => `
                <button type="button" class="emoji-btn ${q === l.v ? 'selected' : ''}"
                  data-action="set-quality" data-id="${tracker.id}" data-val="${l.v}"
                  style="width:30px;height:30px;font-size:0.95rem;border-color:${q === l.v ? escHtml(scheme.main) : escHtml(scheme.border)};background:${q === l.v ? escHtml(scheme.soft) : '#fff'};">${l.icon}</button>
              `).join('')}
            </div>
          </div>
        `;
      }
      if (mod === 'checklist') {
        const items = tracker.checklistItems || [];
        const checks = log.checklist || {};
        return `
          <div style="display:flex;flex-direction:column;gap:5px;">
            ${items.map((item, idx) => `
              <label style="display:flex;align-items:center;gap:8px;font-size:0.88rem;cursor:pointer;color:${escHtml(scheme.dark)};">
                <input type="checkbox" ${checks[idx] ? 'checked' : ''} data-action="toggle-check" data-id="${tracker.id}" data-idx="${idx}"
                  style="accent-color:${escHtml(scheme.main)};" />
                <span style="${checks[idx] ? 'text-decoration:line-through;opacity:0.65;' : 'font-weight:600;'}">${escHtml(item)}</span>
              </label>
            `).join('')}
          </div>
        `;
      }
      if (mod === 'abstinence') {
        const broken = log.abstinenceBroken === true;
        return `
          <div class="control-row">
            <span style="color:${broken ? 'var(--danger)' : escHtml(scheme.dark)};font-weight:700;">${broken ? '⚠️ Quebra registrada' : '🛡️ Sem quebra'}</span>
            <button type="button" class="btn btn-sm ${broken ? 'btn-danger' : ''}"
              data-action="toggle-abstinence" data-id="${tracker.id}"
              style="${!broken ? `background:${escHtml(scheme.soft)};color:${escHtml(scheme.dark)};` : ''}">
              ${broken ? 'Desfazer quebra' : 'Marcar quebra'}
            </button>
          </div>
        `;
      }
      if (mod === 'heatmap') {
        const tiers = tracker.heatmapTiers || defaultHeatmapTiers(scheme.main, 4);
        const activeTierId = log.heatmapTierId || '';
        return `
          <div>
            <div style="color:${escHtml(scheme.dark)};font-weight:700;font-size:0.84rem;margin-bottom:5px;">Intensidade (Heatmap)</div>
            <div style="display:flex;flex-wrap:wrap;gap:5px;">
              ${tiers.map(tier => {
                const isSel = activeTierId === tier.id;
                return `
                  <button type="button" class="heatmap-pick-btn ${isSel ? 'active' : ''}"
                    data-action="pick-heatmap-tier" data-id="${tracker.id}" data-tier-id="${escHtml(tier.id)}"
                    style="background:${escHtml(tier.color)};color:${getContrastTextForHex(tier.color)};">
                    <span>${escHtml(tier.label || '•')}</span>
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        `;
      }
      return '';
    }).join('');

    return `
      <article class="tracker-card"
        style="--trk-main:${escHtml(scheme.main)};--trk-dark:${escHtml(scheme.dark)};--trk-soft:${escHtml(scheme.soft)};--trk-panel:${escHtml(scheme.panel)};--trk-border:${escHtml(scheme.border)};">
        <div class="tracker-top">
          <div class="tracker-identity" data-open-tracker="${tracker.id}">
            <div class="tracker-icon-box">${escHtml(tracker.icon || '🎯')}</div>
            <div>
              <div style="font-weight:800;font-size:1.03rem;color:${escHtml(scheme.dark)};">${escHtml(tracker.name)}</div>
              ${tracker.description ? `<div class="muted" style="font-size:0.82rem;">${escHtml(tracker.description)}</div>` : ''}
              <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:5px;">
                <span class="tracker-badge">${tabObj ? `${escHtml(tabObj.icon)} ${escHtml(tabObj.name)}` : 'Sem aba'}</span>
                ${getTrackerGoalSummary(tracker) ? `<span class="tracker-badge">Meta: ${escHtml(getTrackerGoalSummary(tracker))}</span>` : ''}
              </div>
            </div>
          </div>
          <button type="button" class="tracker-edit-btn" data-edit-tracker="${tracker.id}" title="Editar tracker">✏️</button>
        </div>

        <div class="tracker-controls">${controlsHtml}</div>

        ${tracker.goalReward ? (() => {
          const goalPctNow = getTrackerGoalPercent(tracker, selectedDate);
          const unlocked = goalPctNow >= 100;
          return `
            <div class="tracker-reward-box ${unlocked ? 'unlocked' : ''}">
              <span>${unlocked ? '🎉' : '🎁'}</span>
              <span>${unlocked ? `Meta concluída! Recompensa: <strong>${escHtml(tracker.goalReward)}</strong>` : `Recompensa: ${escHtml(tracker.goalReward)}`}</span>
            </div>
          `;
        })() : ''}

        ${renderTrackerVisualization(tracker, true, false)}
      </article>
    `;
  }

  function bindTrackerEvents(container) {
    container.querySelectorAll('[data-pick-date]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        setSelectedDate(el.dataset.pickDate);
      });
    });

    container.querySelectorAll('[data-open-tracker]').forEach(el => {
      el.addEventListener('click', () => openTrackerDetailModal(el.dataset.openTracker));
    });

    container.querySelectorAll('[data-edit-tracker]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        openTrackerFormModal(el.dataset.editTracker);
      });
    });

    container.querySelectorAll('[data-toggle-panorama]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const pan = getTrackerPanorama(btn.dataset.togglePanorama);
        pan.open = !pan.open;
        renderMain();
      });
    });

    container.querySelectorAll('[data-pan-mode]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const pan = getTrackerPanorama(btn.dataset.id);
        pan.mode = btn.dataset.panMode || 'month';
        renderMain();
      });
    });

    container.querySelectorAll('[data-pan-prev]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const pan = getTrackerPanorama(btn.dataset.panPrev);
        if (pan.mode === 'year') {
          pan.year--;
        } else {
          pan.month--;
          if (pan.month < 0) { pan.month = 11; pan.year--; }
        }
        renderMain();
      });
    });

    container.querySelectorAll('[data-pan-next]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const pan = getTrackerPanorama(btn.dataset.panNext);
        if (pan.mode === 'year') {
          pan.year++;
        } else {
          pan.month++;
          if (pan.month > 11) { pan.month = 0; pan.year++; }
        }
        renderMain();
      });
    });

    container.querySelectorAll('[data-action]').forEach(el => {
      const action = el.dataset.action;
      const id = el.dataset.id;
      const trk = state.trackers.find(t => t.id === id);
      if (!trk) return;
      const step = Number(trk.counterStep) > 0 ? Number(trk.counterStep) : 1;

      if (action === 'toggle-bool') {
        el.addEventListener('click', () => updateTrackerLog(id, l => ({ ...l, boolean: !l.boolean })));
      } else if (action === 'counter-inc') {
        el.addEventListener('click', () => updateTrackerLog(id, l => ({ ...l, counter: (Number(l.counter) || 0) + step })));
      } else if (action === 'counter-dec') {
        el.addEventListener('click', () => updateTrackerLog(id, l => ({ ...l, counter: Math.max(0, (Number(l.counter) || 0) - step) })));
      } else if (action === 'number-input' || action === 'number-slider') {
        el.addEventListener('change', () => updateTrackerLog(id, l => ({ ...l, number: Number(el.value) || 0 })));
      } else if (action === 'timer-toggle') {
        el.addEventListener('click', () => {
          updateTrackerLog(id, l => {
            if (l.timerRunningSince) {
              const elapsed = Math.floor((Date.now() - l.timerRunningSince) / 1000);
              return { ...l, timerSec: (Number(l.timerSec) || 0) + elapsed, timerRunningSince: null };
            }
            return { ...l, timerRunningSince: Date.now() };
          });
        });
      } else if (action === 'timer-reset') {
        el.addEventListener('click', () => updateTrackerLog(id, l => ({ ...l, timerSec: 0, timerRunningSince: null })));
      } else if (action === 'set-quality') {
        el.addEventListener('click', () => {
          const val = Number(el.dataset.val);
          updateTrackerLog(id, l => ({ ...l, quality: l.quality === val ? 0 : val }));
        });
      } else if (action === 'toggle-check') {
        el.addEventListener('change', () => {
          const idx = el.dataset.idx;
          updateTrackerLog(id, l => ({
            ...l,
            checklist: { ...(l.checklist || {}), [idx]: el.checked }
          }));
        });
      } else if (action === 'toggle-abstinence') {
        el.addEventListener('click', () => updateTrackerLog(id, l => ({ ...l, abstinenceBroken: !l.abstinenceBroken })));
      } else if (action === 'pick-heatmap-tier') {
        el.addEventListener('click', () => {
          const tierId = el.dataset.tierId;
          updateTrackerLog(id, l => ({
            ...l,
            heatmapTierId: l.heatmapTierId === tierId ? '' : tierId
          }));
        });
      }
    });
  }

  function getWeekDatesSundayToSaturday(baseDateStr) {
    const dt = parseDateStr(baseDateStr);
    const sunday = new Date(dt);
    sunday.setDate(dt.getDate() - dt.getDay());
    const arr = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(sunday);
      d.setDate(sunday.getDate() + i);
      arr.push(toDateStr(d));
    }
    return arr;
  }

  // ==================== CICLO MENSTRUAL (BASE DE CÁLCULO DA IMAGEM DA PÁGINA 5) ====================
  function getSortedPeriodDates() {
    return Object.keys(state.cycleLogs || {})
      .filter(d => state.cycleLogs[d]?.period)
      .sort();
  }

  function getCycleEpisodes(periodDates) {
    // Agrupa dias consecutivos (ou separados por até 2 dias) como um mesmo episódio menstrual
    if (!periodDates.length) return [];
    const episodes = [[periodDates[0]]];
    for (let i = 1; i < periodDates.length; i++) {
      const lastEp = episodes[episodes.length - 1];
      const lastDay = lastEp[lastEp.length - 1];
      if (diffDays(lastDay, periodDates[i]) <= 2) {
        lastEp.push(periodDates[i]);
      } else {
        episodes.push([periodDates[i]]);
      }
    }
    return episodes.map(ep => ({
      start: ep[0],
      end: ep[ep.length - 1],
      length: diffDays(ep[0], ep[ep.length - 1]) + 1
    }));
  }

  function getAverageCycleLength(episodes) {
    if (episodes.length < 2) return 28;
    const gaps = [];
    for (let i = 1; i < episodes.length; i++) {
      const g = diffDays(episodes[i - 1].start, episodes[i].start);
      if (g >= 18 && g <= 60) gaps.push(g);
    }
    if (!gaps.length) return 28;
    return Math.round(gaps.reduce((s, v) => s + v, 0) / gaps.length);
  }

  function getCycleDayClassification(dateStr, episodes, avgLen) {
    // 1. Dias explicitamente marcados como menstruação
    if (state.cycleLogs?.[dateStr]?.period) {
      let dCount = 1;
      let cursor = addDays(dateStr, -1);
      while (state.cycleLogs?.[cursor]?.period) {
        dCount++;
        cursor = addDays(cursor, -1);
      }
      return {
        phase: CYCLE_PHASES_INFO.menstrual,
        cycleDay: dCount,
        isMarkedPeriod: true,
        note: `Dia ${dCount} de menstruação marcada`
      };
    }

    if (!episodes.length) return null;

    // Encontra o episódio de início de ciclo anterior ou igual a dateStr
    let prevEp = null;
    let nextEp = null;
    for (let i = 0; i < episodes.length; i++) {
      if (episodes[i].start <= dateStr) {
        prevEp = episodes[i];
        nextEp = episodes[i + 1] || null;
      }
    }

    if (!prevEp) return null;

    const cycleDay = diffDays(prevEp.start, dateStr) + 1;
    const avgPeriodLen = Math.max(4, Math.min(7, Math.round(
      episodes.reduce((s, e) => s + e.length, 0) / episodes.length
    )));

    // 2. Se já existe um próximo ciclo registrado depois desta data, calculamos retrospectivamente com precisão:
    // Fase lútea dura os 14 dias anteriores à próxima menstruação; Período Fértil: dias 11 a 17 antes da próxima menstruação (ovulação = -14d)
    if (nextEp) {
      const daysUntilNext = diffDays(dateStr, nextEp.start);
      if (daysUntilNext <= 10) {
        return {
          phase: CYCLE_PHASES_INFO.luteal,
          cycleDay,
          note: `Dia ${cycleDay} do ciclo · Fase Lútea (${daysUntilNext}d antes da próxima menstruação)`
        };
      }
      if (daysUntilNext === 14) {
        return {
          phase: CYCLE_PHASES_INFO.fertile,
          cycleDay,
          isOvulationDay: true,
          note: `Dia ${cycleDay} do ciclo · Dia provável da Ovulação`
        };
      }
      if (daysUntilNext >= 11 && daysUntilNext <= 17) {
        return {
          phase: CYCLE_PHASES_INFO.fertile,
          cycleDay,
          note: `Dia ${cycleDay} do ciclo · Período Fértil`
        };
      }
      return {
        phase: CYCLE_PHASES_INFO.folicular,
        cycleDay,
        note: `Dia ${cycleDay} do ciclo · Fase Folicular`
      };
    }

    // 3. Para o ciclo atual/futuro (baseado na imagem de referência: ciclo de avgLen dias, ovulação = avgLen - 14, período fértil = ovulação - 3 a + 3, fase lútea = após período fértil até avgLen, próxima menstruação prevista em tom mais claro)
    const cycleLen = Math.max(24, Math.min(40, avgLen));
    const ovulationDay = Math.max(10, cycleLen - 14); // Ex: num ciclo de 28d -> dia 14
    const fertileStart = ovulationDay - 3;            // Ex: dia 11
    const fertileEnd = ovulationDay + 3;              // Ex: dia 17

    // Dentro do ciclo atual (Dias 1 até cycleLen)
    if (cycleDay <= cycleLen) {
      if (cycleDay < fertileStart) {
        return {
          phase: CYCLE_PHASES_INFO.folicular,
          cycleDay,
          note: `Dia ${cycleDay} do ciclo · Fase Folicular`
        };
      }
      if (cycleDay === ovulationDay) {
        return {
          phase: CYCLE_PHASES_INFO.fertile,
          cycleDay,
          isOvulationDay: true,
          note: `Dia ${cycleDay} do ciclo · Dia provável da Ovulação`
        };
      }
      if (cycleDay >= fertileStart && cycleDay <= fertileEnd) {
        return {
          phase: CYCLE_PHASES_INFO.fertile,
          cycleDay,
          note: `Dia ${cycleDay} do ciclo · Período Fértil`
        };
      }
      return {
        phase: CYCLE_PHASES_INFO.luteal,
        cycleDay,
        note: `Dia ${cycleDay} do ciclo · Fase Lútea`
      };
    }

    // Dias da próxima menstruação prevista (tom mais claro da mesma cor usada para marcar o período menstrual)
    const nextCycleDay = ((cycleDay - 1) % cycleLen) + 1;
    if (nextCycleDay <= avgPeriodLen) {
      return {
        phase: CYCLE_PHASES_INFO.predicted_menstrual,
        cycleDay: nextCycleDay,
        isPredictedPeriod: true,
        note: `Previsão da próxima menstruação (Dia ${nextCycleDay} estimado)`
      };
    }
    if (nextCycleDay < fertileStart) {
      return {
        phase: CYCLE_PHASES_INFO.folicular,
        cycleDay: nextCycleDay,
        note: `Dia ${nextCycleDay} estimado · Fase Folicular`
      };
    }
    if (nextCycleDay === ovulationDay) {
      return {
        phase: CYCLE_PHASES_INFO.fertile,
        cycleDay: nextCycleDay,
        isOvulationDay: true,
        note: `Dia ${nextCycleDay} estimado · Ovulação prevista`
      };
    }
    if (nextCycleDay >= fertileStart && nextCycleDay <= fertileEnd) {
      return {
        phase: CYCLE_PHASES_INFO.fertile,
        cycleDay: nextCycleDay,
        note: `Dia ${nextCycleDay} estimado · Período Fértil`
      };
    }
    return {
      phase: CYCLE_PHASES_INFO.luteal,
      cycleDay: nextCycleDay,
      note: `Dia ${nextCycleDay} estimado · Fase Lútea`
    };
  }

  function renderCicloTab() {
    const periodDates = getSortedPeriodDates();
    const episodes = getCycleEpisodes(periodDates);
    const avgLen = getAverageCycleLength(episodes);

    const firstDay = new Date(cycleCalYear, cycleCalMonth, 1).getDay();
    const daysInMonth = new Date(cycleCalYear, cycleCalMonth + 1, 0).getDate();
    const todayStr = toDateStr(new Date());

    let cells = '';
    for (let i = 0; i < firstDay; i++) cells += `<div></div>`;
    for (let d = 1; d <= daysInMonth; d++) {
      const dStr = `${cycleCalYear}-${String(cycleCalMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const info = getCycleDayClassification(dStr, episodes, avgLen);
      const isMarkedPeriod = !!info?.isMarkedPeriod;
      const isPredictedPeriod = !!info?.isPredictedPeriod;
      const isOvulationDay = !!info?.isOvulationDay;

      let bgStyle = '';
      if (info) {
        if (isMarkedPeriod) {
          bgStyle = `background:${escHtml(info.phase.color)};color:#fff;`;
        } else if (isPredictedPeriod) {
          bgStyle = `background:${escHtml(info.phase.color)};color:#2F2344;border:1.5px dashed #D47B2A;`;
        } else if (isOvulationDay) {
          bgStyle = `background:${escHtml(info.phase.color)};color:#fff;font-weight:900;`;
        } else {
          bgStyle = `background:${escHtml(info.phase.softBg)};color:var(--text-main);`;
        }
      }

      cells += `
        <div class="cycle-cell ${dStr === selectedDate ? 'selected' : ''} ${dStr === todayStr ? 'today' : ''}"
             data-cycle-date="${dStr}"
             style="${bgStyle}">
          <span style="font-size:0.82rem;font-weight:800;">${d}</span>
          ${info
            ? `<span style="font-size:0.75rem;line-height:1;" title="${escHtml(info.phase.name)}">${isOvulationDay ? '🌟' : info.phase.emoji}</span>`
            : `<span style="height:10px;"></span>`
          }
        </div>
      `;
    }

    const selectedInfo = getCycleDayClassification(selectedDate, episodes, avgLen);
    const activePhase = selectedInfo ? selectedInfo.phase : CYCLE_PHASES_INFO.menstrual;
    const isSelectedPeriod = !!state.cycleLogs?.[selectedDate]?.period;

    const legendPhases = [
      CYCLE_PHASES_INFO.menstrual,
      CYCLE_PHASES_INFO.predicted_menstrual,
      CYCLE_PHASES_INFO.folicular,
      CYCLE_PHASES_INFO.fertile,
      CYCLE_PHASES_INFO.luteal
    ];

    return `
      <div class="section-stack">
        <section class="card">
          <div class="card-header">
            <div>
              <h2 class="card-title">🩸 Ciclo Menstrual · ${MONTHS_PT[cycleCalMonth]} ${cycleCalYear}</h2>
              <div class="muted">Toque em um dia no calendário para selecionar e marque os dias em que menstruou.</div>
            </div>
            <div style="display:flex;align-items:center;gap:6px;">
              <button type="button" class="icon-btn" id="cyclePrevMonth">‹</button>
              <button type="button" class="icon-btn" id="cycleNextMonth">›</button>
            </div>
          </div>

          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;background:#FAF6FF;border:1px solid var(--border-soft);border-radius:14px;padding:10px 14px;margin-bottom:12px;">
            <div>
              <div style="font-weight:800;color:var(--purple-deeper);">Dia selecionado: ${formatDateBR(selectedDate)}</div>
              <div class="muted" style="font-size:0.84rem;">
                ${selectedInfo
                  ? `${selectedInfo.phase.emoji} <strong>${escHtml(selectedInfo.phase.name)}</strong> (${escHtml(selectedInfo.note)})`
                  : 'Marque os dias em que você menstruou para visualizar as fases e a previsão do próximo ciclo.'}
              </div>
            </div>
            <button type="button" class="btn btn-sm ${isSelectedPeriod ? 'btn-danger' : 'btn-primary'}" id="togglePeriodDayBtn"
              style="${!isSelectedPeriod ? 'background:#EE9E38;color:#fff;' : ''}">
              ${isSelectedPeriod ? '✕ Desmarcar menstruação' : '🩸 Marcar menstruação neste dia'}
            </button>
          </div>

          <div class="month-grid-header">
            ${WEEKDAYS_SHORT.map(w => `<span>${w}</span>`).join('')}
          </div>
          <div class="month-grid" style="margin-bottom:12px;">${cells}</div>

          <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:space-between;">
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              ${legendPhases.map(ph => `
                <span class="cycle-phase-pill" style="background:${escHtml(ph.id === 'predicted_menstrual' ? ph.color : ph.softBg)};color:${escHtml(ph.id === 'predicted_menstrual' ? '#2F2344' : ph.color)};">
                  ${ph.emoji} ${escHtml(ph.name)}
                </span>
              `).join('')}
            </div>
            <span class="badge">Ciclo base: ${avgLen} dias</span>
          </div>
        </section>

        <section class="card" style="border-top:5px solid ${escHtml(activePhase.color)};">
          <div class="card-header">
            <div>
              <h3 class="card-title" style="color:${escHtml(activePhase.id === 'predicted_menstrual' ? '#B97858' : activePhase.color)};">
                ${activePhase.emoji} ${escHtml(activePhase.name)}
              </h3>
              <div class="muted">${selectedInfo ? escHtml(selectedInfo.note) : 'Guia da fase · Selecione qualquer dia no calendário acima'}</div>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:4px;">
              ${[CYCLE_PHASES_INFO.menstrual, CYCLE_PHASES_INFO.folicular, CYCLE_PHASES_INFO.fertile, CYCLE_PHASES_INFO.luteal].map(ph => `
                <button type="button" class="btn btn-sm" data-preview-phase="${ph.id}"
                  style="background:${activePhase.id === ph.id ? escHtml(ph.color) : escHtml(ph.softBg)};color:${activePhase.id === ph.id ? '#fff' : escHtml(ph.color)};padding:4px 9px;font-size:0.75rem;">
                  ${ph.emoji}
                </button>
              `).join('')}
            </div>
          </div>

          <div class="cycle-info-grid">
            <div class="cycle-info-card">
              <div style="font-weight:800;color:var(--purple-deeper);margin-bottom:5px;">🧬 O que acontece no corpo</div>
              <p style="font-size:0.88rem;color:var(--text-main);">${escHtml(activePhase.bodySummary)}</p>
            </div>
            <div class="cycle-info-card">
              <div style="font-weight:800;color:var(--purple-deeper);margin-bottom:5px;">💭 O que você pode sentir</div>
              <p style="font-size:0.88rem;color:var(--text-main);">${escHtml(activePhase.feelings)}</p>
            </div>
            <div class="cycle-info-card">
              <div style="font-weight:800;color:var(--purple-deeper);margin-bottom:5px;">🌿 Como amenizar os impactos</div>
              <p style="font-size:0.88rem;color:var(--text-main);">${escHtml(activePhase.tips)}</p>
            </div>
          </div>
        </section>
      </div>
    `;
  }

  function bindCicloEvents(container) {
    document.getElementById('cyclePrevMonth')?.addEventListener('click', () => {
      cycleCalMonth--;
      if (cycleCalMonth < 0) { cycleCalMonth = 11; cycleCalYear--; }
      renderMain();
    });
    document.getElementById('cycleNextMonth')?.addEventListener('click', () => {
      cycleCalMonth++;
      if (cycleCalMonth > 11) { cycleCalMonth = 0; cycleCalYear++; }
      renderMain();
    });

    container.querySelectorAll('[data-cycle-date]').forEach(el => {
      el.addEventListener('click', () => {
        setSelectedDate(el.dataset.cycleDate);
      });
    });

    document.getElementById('togglePeriodDayBtn')?.addEventListener('click', () => {
      const nextCycleLogs = { ...(state.cycleLogs || {}) };
      if (nextCycleLogs[selectedDate]?.period) {
        delete nextCycleLogs[selectedDate];
        showToast('Dia desmarcado.');
      } else {
        nextCycleLogs[selectedDate] = { period: true };
        showToast('Menstruação marcada neste dia!');
      }
      saveState({ ...state, cycleLogs: nextCycleLogs });
      renderMain();
    });

    container.querySelectorAll('[data-preview-phase]').forEach(btn => {
      btn.addEventListener('click', () => {
        const ph = CYCLE_PHASES_INFO[btn.dataset.previewPhase];
        if (!ph) return;
        const card = btn.closest('.card');
        if (!card) return;
        card.style.borderTopColor = ph.color;
        const titleEl = card.querySelector('.card-title');
        if (titleEl) {
          titleEl.style.color = ph.color;
          titleEl.textContent = `${ph.emoji} ${ph.name}`;
        }
        const subEl = card.querySelector('.muted');
        if (subEl) subEl.textContent = ph.daysLabel;
        const ps = card.querySelectorAll('.cycle-info-card p');
        if (ps[0]) ps[0].textContent = ph.bodySummary;
        if (ps[1]) ps[1].textContent = ph.feelings;
        if (ps[2]) ps[2].textContent = ph.tips;
      });
    });
  }

  // ==================== INÍCIO (FUNDIDO COM EVOLUÇÃO) ====================
  function renderInicio() {
    const yesterdayStr = addDays(selectedDate, -1);
    const yesterdayCompleted = state.trackers.filter(t => isTrackerCompletedOnDate(t, yesterdayStr)).length;
    const yesterdaySpent = state.finance.entries
      .filter(e => e.date === yesterdayStr)
      .reduce((s, e) => s + Number(e.amount || 0), 0);

    const todayCompleted = state.trackers.filter(t => isTrackerCompletedOnDate(t, selectedDate)).length;
    const todaySpent = state.finance.entries
      .filter(e => e.date === selectedDate)
      .reduce((s, e) => s + Number(e.amount || 0), 0);
    const todayMoods = (state.moodLogs[selectedDate]?.moodIds || [])
      .map(id => state.moods.find(m => m.id === id))
      .filter(Boolean);

    // Dados da Evolução fundida abaixo dos atalhos
    const dt = parseDateStr(selectedDate);
    const y = dt.getFullYear();
    const m = dt.getMonth();
    const periodInfo = getEvolutionPeriodDates(selectedDate, evolutionPeriod);
    const dateSet = new Set(periodInfo.currentDates);
    const prevDateSet = new Set(periodInfo.prevDates);

    const periodEntries = state.finance.entries.filter(e => dateSet.has(e.date));
    const prevPeriodEntries = state.finance.entries.filter(e => prevDateSet.has(e.date));

    const totalIncome = periodEntries
      .filter(e => e.type === 'income' || Number(e.amount || 0) < 0)
      .reduce((s, e) => s + Math.abs(Number(e.amount || 0)), 0);
    const totalSpent = periodEntries
      .filter(e => e.type !== 'income' && Number(e.amount || 0) >= 0)
      .reduce((s, e) => s + Number(e.amount || 0), 0);
    const prevSpent = prevPeriodEntries
      .filter(e => e.type !== 'income' && Number(e.amount || 0) >= 0)
      .reduce((s, e) => s + Number(e.amount || 0), 0);

    const monthlyBudget = Number(state.finance.monthlyBudget || 0);
    const finPct = monthlyBudget > 0 ? Math.round((totalSpent / monthlyBudget) * 100) : 0;

    const weekDates = getWeekDatesSundayToSaturday(selectedDate);
    const weekDayItems = weekDates.map((dStr, idx) => {
      const val = state.finance.entries
        .filter(e => e.date === dStr && e.type !== 'income' && Number(e.amount || 0) >= 0)
        .reduce((s, e) => s + Number(e.amount || 0), 0);
      return {
        dStr,
        weekdayLabel: WEEKDAYS_SHORT[idx][0],
        dayNumber: Number(dStr.split('-')[2]),
        val
      };
    });
    const maxWeekVal = Math.max(1, ...weekDayItems.map(x => x.val));

    const activeDaysCount = Math.max(1, periodInfo.currentDates.length);
    const dailyAvg = totalSpent / activeDaysCount;
    const prevDailyAvg = prevSpent / Math.max(1, periodInfo.prevDates.length);
    const dailyTrendLabel = dailyAvg > prevDailyAvg
      ? `Média de R$ ${dailyAvg.toFixed(2)}/dia (acima do período anterior)`
      : dailyAvg < prevDailyAvg
        ? `Média de R$ ${dailyAvg.toFixed(2)}/dia (abaixo do período anterior)`
        : `Média de R$ ${dailyAvg.toFixed(2)}/dia (estável)`;

    const ymPrefix = `${y}-${String(m + 1).padStart(2, '0')}`;
    const currentMonthSpent = state.finance.entries
      .filter(e => e.date.startsWith(ymPrefix) && e.type !== 'income' && Number(e.amount || 0) >= 0)
      .reduce((s, e) => s + Number(e.amount || 0), 0);
    const prevMonthDt = new Date(y, m - 1, 1);
    const prevYmPrefix = `${prevMonthDt.getFullYear()}-${String(prevMonthDt.getMonth() + 1).padStart(2, '0')}`;
    const prevMonthSpent = state.finance.entries
      .filter(e => e.date.startsWith(prevYmPrefix) && e.type !== 'income' && Number(e.amount || 0) >= 0)
      .reduce((s, e) => s + Number(e.amount || 0), 0);
    const monthlyTrendLabel = currentMonthSpent > prevMonthSpent
      ? `${MONTHS_PT[m]} em R$ ${currentMonthSpent.toFixed(2)} vs. R$ ${prevMonthSpent.toFixed(2)} no mês anterior`
      : currentMonthSpent < prevMonthSpent
        ? `${MONTHS_PT[m]} em R$ ${currentMonthSpent.toFixed(2)} vs. R$ ${prevMonthSpent.toFixed(2)} no mês anterior`
        : `${MONTHS_PT[m]} estável em R$ ${currentMonthSpent.toFixed(2)}`;

    return `
      <div class="section-stack">
        <section class="card" style="background:linear-gradient(135deg,#FFFFFF,#F4ECFC);">
          <div class="card-header">
            <h2 class="card-title">⏪ Resumo do dia anterior (${formatDateBR(yesterdayStr)})</h2>
            <button type="button" class="btn btn-sm btn-soft" data-jump-date="${yesterdayStr}">Abrir dia</button>
          </div>
          <div class="kpi-grid">
            <div class="kpi-box">
              <div class="muted">Trackers concluídos</div>
              <div class="kpi-value">${yesterdayCompleted} / ${state.trackers.length}</div>
            </div>
            <div class="kpi-box">
              <div class="muted">Gastos do dia anterior</div>
              <div class="kpi-value">R$ ${yesterdaySpent.toFixed(2)}</div>
            </div>
          </div>
        </section>

        <section class="card">
          <div class="card-header">
            <h2 class="card-title">✨ Como foi seu dia? (${formatDateBR(selectedDate)})</h2>
            <span class="badge">${todayCompleted}/${state.trackers.length} trackers</span>
          </div>
          <div class="kpi-grid" style="margin-bottom:12px;">
            <div class="kpi-box">
              <div class="muted">Humor</div>
              <div style="font-weight:800;margin-top:4px;">
                ${todayMoods.length ? todayMoods.map(m => `${escHtml(m.emoji)} ${escHtml(m.name)}`).join(', ') : 'Ainda não registrado'}
              </div>
            </div>
            <div class="kpi-box">
              <div class="muted">Finanças no dia</div>
              <div class="kpi-value">R$ ${todaySpent.toFixed(2)}</div>
            </div>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            <button type="button" class="btn btn-sm btn-soft" data-go-tab="todos">🎯 Trackers</button>
            <button type="button" class="btn btn-sm btn-soft" data-go-tab="humor">💜 Registrar humor</button>
            <button type="button" class="btn btn-sm btn-soft" data-go-tab="ciclo">🩸 Ciclo</button>
            <button type="button" class="btn btn-sm btn-soft" data-go-tab="financas">💰 Finanças</button>
            <button type="button" class="btn btn-sm btn-soft" data-go-tab="diario">📔 Diário</button>
          </div>
        </section>

        <section class="card">
          <div class="evol-period-bar">
            <div>
              <h2 class="card-title">📈 Análises e Evolução · ${escHtml(periodInfo.label)}</h2>
              <div class="muted">Toque em qualquer tracker para ver detalhes ou editar registros.</div>
            </div>
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
              <button type="button" class="btn btn-sm ${evolutionPeriod === 'week' ? 'btn-primary' : 'btn-soft'}" data-evol-period="week">Semana</button>
              <button type="button" class="btn btn-sm ${evolutionPeriod === 'month' ? 'btn-primary' : 'btn-soft'}" data-evol-period="month">Mês</button>
              <button type="button" class="btn btn-sm ${evolutionPeriod === 'year' ? 'btn-primary' : 'btn-soft'}" data-evol-period="year">Ano</button>
              <button type="button" class="btn btn-sm btn-soft" id="evolBackupBtn">💾 Backup</button>
            </div>
          </div>
        </section>

        <div class="trackers-grid">
          ${state.trackers.map(trk => {
            const scheme = getHabitColorScheme(trk.color);
            return `
              <article class="tracker-card"
                style="--trk-main:${escHtml(scheme.main)};--trk-dark:${escHtml(scheme.dark)};--trk-soft:${escHtml(scheme.soft)};--trk-panel:${escHtml(scheme.panel)};--trk-border:${escHtml(scheme.border)};cursor:pointer;"
                data-open-tracker="${trk.id}">
                <div class="tracker-identity">
                  <div class="tracker-icon-box">${escHtml(trk.icon)}</div>
                  <div>
                    <div style="font-weight:800;color:${escHtml(scheme.dark)};">${escHtml(trk.name)}</div>
                    ${trk.description ? `<div class="muted" style="font-size:0.8rem;">${escHtml(trk.description)}</div>` : ''}
                  </div>
                </div>
                ${renderTrackerPeriodAnalysis(trk, periodInfo)}
                ${renderTrackerVisualization(trk, true, false)}
              </article>
            `;
          }).join('')}
        </div>

        ${renderMoodEvolutionCard(periodInfo)}

        <section class="card evol-finance-strip">
          <div class="evol-finance-top">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h3 class="card-title">💼 Resumo Financeiro · ${escHtml(periodInfo.label)}</h3>
              <span class="badge">${finPct}% do orçamento</span>
            </div>

            <div class="evol-inc-exp-box">
              <div class="evol-inc-exp-title">Receitas vs. Despesas</div>
              <div class="evol-inc-exp-line" style="color:var(--success);">
                <span>Receita:</span>
                <span>R$ ${totalIncome.toFixed(2)}</span>
              </div>
              <div class="evol-inc-exp-line" style="color:var(--purple-deeper);">
                <span>Despesa:</span>
                <span>R$ ${totalSpent.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div class="evol-finance-grid">
            <div class="evol-subpanel">
              <div style="font-size:0.82rem;font-weight:800;color:var(--purple-dark);margin-bottom:8px;">Distribuição de gastos por categoria</div>
              ${renderCategoryDonutCard('', state.finance.categories, periodEntries, totalSpent).replace('<section class="card">', '').replace('</section>', '').replace('<h3 class="card-title" style="margin-bottom:12px;"></h3>', '')}
            </div>

            <div class="evol-subpanel">
              <div style="font-size:0.82rem;font-weight:800;color:var(--purple-dark);margin-bottom:8px;">Gastos por dia da semana (${formatDateBR(weekDates[0])} – ${formatDateBR(weekDates[6])})</div>
              <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:6px;align-items:end;">
                ${weekDayItems.map(item => {
                  const barH = item.val > 0 ? Math.max(8, Math.round((item.val / maxWeekVal) * 44)) : 4;
                  return `
                    <div class="weekday-bar-col" title="${item.weekdayLabel} dia ${item.dayNumber}: R$ ${item.val.toFixed(2)}">
                      <div class="weekday-bar-track">
                        <div class="weekday-bar-fill" style="height:${barH}px;background:${item.val > 0 ? 'var(--purple-primary)' : 'var(--bg-soft)'};"></div>
                      </div>
                      <span class="weekday-bar-sub">${item.weekdayLabel}</span>
                      <span class="weekday-bar-sub" style="color:var(--purple-dark);">${item.dayNumber}</span>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          </div>

          <div class="evol-trends-row">
            <div class="evol-trend-card">
              <div style="font-weight:800;color:var(--purple-dark);margin-bottom:2px;">Tendência diária</div>
              <div>${escHtml(dailyTrendLabel)}</div>
            </div>
            <div class="evol-trend-card">
              <div style="font-weight:800;color:var(--purple-dark);margin-bottom:2px;">Tendência mensal</div>
              <div>${escHtml(monthlyTrendLabel)}</div>
            </div>
          </div>
        </section>
      </div>
    `;
  }

  function bindInicioEvents(container) {
    container.querySelectorAll('[data-jump-date]').forEach(b => b.addEventListener('click', () => setSelectedDate(b.dataset.jumpDate)));
    container.querySelectorAll('[data-go-tab]').forEach(b => b.addEventListener('click', () => {
      activeTabId = b.dataset.goTab;
      renderAll();
    }));
    container.querySelectorAll('[data-evol-period]').forEach(btn => {
      btn.addEventListener('click', () => {
        evolutionPeriod = btn.dataset.evolPeriod || 'month';
        renderMain();
      });
    });
    document.getElementById('evolBackupBtn')?.addEventListener('click', openBackupAndReorderModal);
    bindTrackerEvents(container);
  }

  function renderFoodDailyNotesCard() {
    const noteText = (state.foodDailyNotes && state.foodDailyNotes[selectedDate]) || '';
    return `
      <section class="card">
        <div class="card-header" style="margin-bottom:8px;">
          <div>
            <h2 class="card-title">📝 Anotações diárias (${formatDateBR(selectedDate)})</h2>
            <p class="muted" style="font-size:0.84rem;">Espaço livre para notas do dia — opcional e independente de qualquer registro.</p>
          </div>
          <button type="button" class="btn btn-sm btn-soft" id="saveFoodDailyNoteBtn">Salvar nota</button>
        </div>
        <textarea id="foodDailyNoteTextarea" rows="3" placeholder="Escreva aqui qualquer anotação livre sobre o seu dia...">${escHtml(noteText)}</textarea>
      </section>
    `;
  }

  function renderFoodEmotionalJournalSection() {
    const entries = [...(state.foodJournal || [])].sort((a, b) => String(b.datetime || '').localeCompare(String(a.datetime || '')));
    return `
      <section class="card">
        <div class="card-header" style="flex-direction:column;align-items:flex-start;gap:4px;">
          <h2 class="card-title">Diário alimentar/emocional</h2>
          <p class="muted">Registre contexto, sentimentos e o que poderia ajudar — sem precisar quantificar comida.</p>
        </div>

        <div class="form-group">
          <label class="form-label" for="foodDtInput">Data e horário</label>
          <input type="datetime-local" id="foodDtInput" value="${escHtml(nowDateTimeLocalValue(selectedDate))}" />
        </div>

        <div class="form-group">
          <label class="form-label" for="foodBeforeInput">O que aconteceu antes?</label>
          <textarea id="foodBeforeInput" rows="2" placeholder="Ex.: estava sozinha, entediada, tinha acabado de almoçar..."></textarea>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label class="form-label" for="foodHungerInput">Fome física (0 a 10, opcional)</label>
            <input type="number" min="0" max="10" id="foodHungerInput" placeholder="" />
          </div>
          <div class="form-group">
            <label class="form-label" for="foodUrgeInput">Intensidade da vontade (0 a 10, opcional)</label>
            <input type="number" min="0" max="10" id="foodUrgeInput" placeholder="" />
          </div>
        </div>

        <div class="form-group">
          <label class="form-label" for="foodFeelingInput">O que estava sentindo?</label>
          <input type="text" id="foodFeelingInput" placeholder="Ansiedade, tédio, tristeza..." />
        </div>

        <div class="form-group">
          <label class="form-label" for="foodHappenedInput">O que aconteceu?</label>
          <textarea id="foodHappenedInput" rows="2" placeholder=""></textarea>
        </div>

        <div class="form-group">
          <label class="form-label" for="foodAfterInput">Como ficou depois?</label>
          <textarea id="foodAfterInput" rows="2" placeholder=""></textarea>
        </div>

        <div class="form-group">
          <label class="form-label" for="foodHelpInput">O que poderia ajudar numa próxima vez?</label>
          <textarea id="foodHelpInput" rows="2" placeholder=""></textarea>
        </div>

        <button type="button" class="btn btn-primary" id="saveFoodJournalBtn">Salvar registro</button>

        ${entries.length > 0 ? `
          <div style="margin-top:18px;display:flex;flex-direction:column;gap:10px;">
            <h3 class="form-label">Registros salvos (${entries.length})</h3>
            ${entries.map(item => `
              <div class="food-entry-card">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                  <strong style="color:var(--purple-dark);">${escHtml(String(item.datetime || '').replace('T', ' '))}</strong>
                  <button type="button" class="btn btn-sm btn-danger" data-del-food="${escHtml(item.id)}">Excluir</button>
                </div>
                ${item.before ? `<div style="font-size:0.88rem;"><strong>Antes:</strong> ${escHtml(item.before)}</div>` : ''}
                ${(item.hunger !== '' || item.urge !== '') ? `
                  <div class="muted" style="font-size:0.82rem;">
                    ${item.hunger !== '' ? `Fome física: <strong>${escHtml(item.hunger)}/10</strong>` : ''}
                    ${(item.hunger !== '' && item.urge !== '') ? ' · ' : ''}
                    ${item.urge !== '' ? `Vontade: <strong>${escHtml(item.urge)}/10</strong>` : ''}
                  </div>
                ` : ''}
                ${item.feeling ? `<div style="font-size:0.88rem;"><strong>Sentindo:</strong> ${escHtml(item.feeling)}</div>` : ''}
                ${item.happened ? `<div style="font-size:0.88rem;"><strong>O que aconteceu:</strong> ${escHtml(item.happened)}</div>` : ''}
                ${item.after ? `<div style="font-size:0.88rem;"><strong>Depois:</strong> ${escHtml(item.after)}</div>` : ''}
                ${item.help ? `<div style="font-size:0.88rem;"><strong>Para ajudar depois:</strong> ${escHtml(item.help)}</div>` : ''}
              </div>
            `).join('')}
          </div>
        ` : ''}
      </section>
    `;
  }

  function bindFoodJournalEvents(container) {
    const dailyNoteArea = document.getElementById('foodDailyNoteTextarea');
    const persistFoodDailyNote = (showFeedback = false) => {
      if (!dailyNoteArea) return;
      const nextNotes = { ...(state.foodDailyNotes || {}) };
      const val = dailyNoteArea.value;
      if (val.trim()) nextNotes[selectedDate] = val;
      else delete nextNotes[selectedDate];
      saveState({ ...state, foodDailyNotes: nextNotes });
      if (showFeedback) showToast('Anotação diária salva!');
    };
    dailyNoteArea?.addEventListener('change', () => persistFoodDailyNote(false));
    document.getElementById('saveFoodDailyNoteBtn')?.addEventListener('click', () => persistFoodDailyNote(true));

    document.getElementById('saveFoodJournalBtn')?.addEventListener('click', () => {
      const datetime = document.getElementById('foodDtInput').value || nowDateTimeLocalValue(selectedDate);
      const before = document.getElementById('foodBeforeInput').value.trim();
      const hunger = document.getElementById('foodHungerInput').value.trim();
      const urge = document.getElementById('foodUrgeInput').value.trim();
      const feeling = document.getElementById('foodFeelingInput').value.trim();
      const happened = document.getElementById('foodHappenedInput').value.trim();
      const after = document.getElementById('foodAfterInput').value.trim();
      const help = document.getElementById('foodHelpInput').value.trim();

      if (!before && !feeling && !happened && !after && !help && !hunger && !urge) {
        return showToast('Preencha ao menos um campo do registro.');
      }

      const newEntry = {
        id: uid('food'),
        datetime,
        before,
        hunger,
        urge,
        feeling,
        happened,
        after,
        help
      };

      saveState({
        ...state,
        foodJournal: [newEntry, ...(state.foodJournal || [])]
      });
      showToast('Registro alimentar/emocional salvo!');
      renderMain();
    });

    container.querySelectorAll('[data-del-food]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.delFood;
        saveState({
          ...state,
          foodJournal: (state.foodJournal || []).filter(x => x.id !== id)
        });
        showToast('Registro removido.');
        renderMain();
      });
    });
  }

  function renderTrackersTab(tabObj) {
    const isTodos = tabObj.id === 'todos';
    const isFoodTab = tabObj.id === 'tab_alimentacao';
    const list = isTodos
      ? state.trackers
      : state.trackers.filter(t => t.tabId === tabObj.id);

    return `
      <div class="section-stack">
        <div class="card" style="padding:14px 18px;">
          <div class="card-header" style="margin-bottom:0;">
            <div>
              <h2 class="card-title">${escHtml(tabObj.icon)} ${escHtml(tabObj.name)}</h2>
              <div class="muted">${isTodos ? 'Todos os seus trackers, inclusive os sem aba.' : 'Trackers desta área.'}</div>
            </div>
            <div style="display:flex;gap:6px;">
              ${!tabObj.system ? `<button type="button" class="btn btn-sm btn-soft" id="editCurrentTabBtn">✏️ Editar aba</button>` : ''}
              <button type="button" class="btn btn-sm btn-primary" id="quickAddTrackerBtn">+ Tracker</button>
            </div>
          </div>
        </div>

        ${list.length === 0
          ? `<div class="card"><p class="muted">Nenhum tracker aqui ainda. Toque em <strong>+</strong> para criar um.</p></div>`
          : `<div class="trackers-grid">${list.map(renderTrackerCard).join('')}</div>`
        }

        ${isFoodTab ? renderFoodDailyNotesCard() + renderFoodEmotionalJournalSection() : ''}
      </div>
    `;
  }

  function renderMoodCalendar() {
    if (moodCalendarView === 'week') {
      const weekDates = getWeekDatesSundayToSaturday(selectedDate);
      return `
        <div class="week-strip">
          ${weekDates.map((dStr, idx) => {
            const mIds = state.moodLogs[dStr]?.moodIds || [];
            const dayMoods = mIds.map(id => state.moods.find(m => m.id === id)).filter(Boolean);
            return `
              <div class="week-day-cell ${dStr === selectedDate ? 'active' : ''}" data-mood-date="${dStr}">
                <span class="week-day-name">${WEEKDAYS_SHORT[idx]}</span>
                <span class="week-day-num">${Number(dStr.split('-')[2])}</span>
                <div class="mood-dots-row">
                  ${dayMoods.map(m => `<span class="mood-dot" style="background:${escHtml(m.color)};width:10px;height:10px;" title="${escHtml(m.name)}"></span>`).join('')}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    if (moodCalendarView === 'year') {
      return `
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
          <button type="button" class="icon-btn" id="moodPrevYear">‹</button>
          <strong>${moodViewYear}</strong>
          <button type="button" class="icon-btn" id="moodNextYear">›</button>
        </div>
        <div class="year-months-grid">
          ${MONTHS_PT.map((mName, mIdx) => {
            const first = new Date(moodViewYear, mIdx, 1).getDay();
            const total = new Date(moodViewYear, mIdx + 1, 0).getDate();
            let items = '';
            for (let b = 0; b < first; b++) items += `<div></div>`;
            for (let d = 1; d <= total; d++) {
              const dStr = `${moodViewYear}-${String(mIdx + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
              const mIds = state.moodLogs[dStr]?.moodIds || [];
              const cols = mIds.map(id => state.moods.find(m => m.id === id)?.color).filter(Boolean);
              items += `
                <div class="year-day-cell" data-mood-date="${dStr}" title="${formatDateBR(dStr)}">
                  <div class="year-day-stripes">
                    ${cols.map(c => `<span style="background:${escHtml(c)};"></span>`).join('')}
                  </div>
                  <span class="year-day-num">${d}</span>
                </div>
              `;
            }
            return `
              <div class="mini-month">
                <div class="mini-month-title">${mName}</div>
                <div class="mini-month-days">${items}</div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    const firstDay = new Date(moodViewYear, moodViewMonth, 1).getDay();
    const daysInMonth = new Date(moodViewYear, moodViewMonth + 1, 0).getDate();
    let cells = '';
    for (let i = 0; i < firstDay; i++) cells += `<div></div>`;
    for (let d = 1; d <= daysInMonth; d++) {
      const dStr = `${moodViewYear}-${String(moodViewMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const mIds = state.moodLogs[dStr]?.moodIds || [];
      const dayMoods = mIds.map(id => state.moods.find(m => m.id === id)).filter(Boolean);
      cells += `
        <div class="month-cell ${dStr === selectedDate ? 'selected' : ''}" data-mood-date="${dStr}">
          <span style="font-size:0.82rem;font-weight:800;">${d}</span>
          <div class="mood-dots-row">
            ${dayMoods.map(m => `<span class="mood-dot" style="background:${escHtml(m.color)};width:9px;height:9px;" title="${escHtml(m.name)}"></span>`).join('')}
          </div>
        </div>
      `;
    }
    return `
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
        <button type="button" class="icon-btn" id="moodPrevMonth">‹</button>
        <strong>${MONTHS_PT[moodViewMonth]} ${moodViewYear}</strong>
        <button type="button" class="icon-btn" id="moodNextMonth">›</button>
      </div>
      <div class="month-grid-header">
        ${WEEKDAYS_SHORT.map(w => `<span>${w}</span>`).join('')}
      </div>
      <div class="month-grid">${cells}</div>
    `;
  }

  function renderHumorTab() {
    const currentEntry = state.moodLogs[selectedDate] || { moodIds: [], note: '' };
    return `
      <div class="section-stack">
        <section class="card">
          <div class="card-header">
            <h2 class="card-title">📅 Calendário de Humor</h2>
            <div style="display:flex;gap:6px;">
              <button type="button" class="btn btn-sm ${moodCalendarView === 'week' ? 'btn-primary' : 'btn-soft'}" data-mood-view="week">Semanal</button>
              <button type="button" class="btn btn-sm ${moodCalendarView === 'month' ? 'btn-primary' : 'btn-soft'}" data-mood-view="month">Mensal</button>
              <button type="button" class="btn btn-sm ${moodCalendarView === 'year' ? 'btn-primary' : 'btn-soft'}" data-mood-view="year">Anual</button>
            </div>
          </div>
          ${renderMoodCalendar()}
        </section>

        <section class="card">
          <div class="card-header">
            <h2 class="card-title">💜 Como você se sentiu? (${formatDateBR(selectedDate)})</h2>
          </div>
          <div class="mood-chips" id="moodSelectionChips" style="margin-bottom:12px;">
            ${state.moods.map(m => {
              const sel = currentEntry.moodIds.includes(m.id);
              return `
                <button type="button" class="mood-chip ${sel ? 'selected' : ''}"
                  data-toggle-mood="${escHtml(m.id)}"
                  style="--chip-color:${escHtml(m.color)};">
                  <span>${escHtml(m.emoji)}</span>
                  <span>${escHtml(m.name)}</span>
                </button>
              `;
            }).join('')}
          </div>
          <div class="form-group">
            <label class="form-label" for="moodNoteInput">Quer escrever algo sobre este dia? (opcional)</label>
            <textarea id="moodNoteInput" rows="2" placeholder="Conte um pouco sobre seu dia...">${escHtml(currentEntry.note || '')}</textarea>
          </div>
          <button type="button" class="btn btn-primary" id="saveMoodDayBtn">Salvar humor do dia</button>
        </section>

        <section class="card">
          <div class="card-header">
            <h2 class="card-title">🎨 Seus Sentimentos</h2>
            <button type="button" class="btn btn-sm btn-soft" id="newMoodBtn">+ Novo sentimento</button>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            ${state.moods.map(m => `
              <div style="display:inline-flex;align-items:center;gap:6px;padding:6px 10px;border-radius:999px;background:#FAF6FF;border:1.5px solid ${escHtml(m.color)};">
                <span>${escHtml(m.emoji)} <strong>${escHtml(m.name)}</strong></span>
                <button type="button" class="icon-btn" style="width:24px;height:24px;font-size:0.75rem;" data-edit-mood="${escHtml(m.id)}">✏️</button>
              </div>
            `).join('')}
          </div>
        </section>
      </div>
    `;
  }

  function bindHumorEvents(container) {
    let draftMoodIds = [...(state.moodLogs[selectedDate]?.moodIds || [])];

    container.querySelectorAll('[data-mood-view]').forEach(b => {
      b.addEventListener('click', () => {
        moodCalendarView = b.dataset.moodView;
        renderMain();
      });
    });

    container.querySelectorAll('[data-mood-date]').forEach(el => {
      el.addEventListener('click', () => setSelectedDate(el.dataset.moodDate));
    });

    document.getElementById('moodPrevMonth')?.addEventListener('click', () => {
      moodViewMonth--;
      if (moodViewMonth < 0) { moodViewMonth = 11; moodViewYear--; }
      renderMain();
    });
    document.getElementById('moodNextMonth')?.addEventListener('click', () => {
      moodViewMonth++;
      if (moodViewMonth > 11) { moodViewMonth = 0; moodViewYear++; }
      renderMain();
    });
    document.getElementById('moodPrevYear')?.addEventListener('click', () => { moodViewYear--; renderMain(); });
    document.getElementById('moodNextYear')?.addEventListener('click', () => { moodViewYear++; renderMain(); });

    container.querySelectorAll('[data-toggle-mood]').forEach(chip => {
      chip.addEventListener('click', () => {
        const id = chip.dataset.toggleMood;
        if (draftMoodIds.includes(id)) {
          draftMoodIds = draftMoodIds.filter(x => x !== id);
          chip.classList.remove('selected');
        } else {
          draftMoodIds.push(id);
          chip.classList.add('selected');
        }
      });
    });

    document.getElementById('saveMoodDayBtn')?.addEventListener('click', () => {
      const note = document.getElementById('moodNoteInput').value.trim();
      const next = {
        ...state,
        moodLogs: {
          ...state.moodLogs,
          [selectedDate]: { moodIds: draftMoodIds, note }
        }
      };
      saveState(next);
      showToast('Humor do dia salvo!');
      renderMain();
    });

    document.getElementById('newMoodBtn')?.addEventListener('click', () => openMoodFormModal(null));
    container.querySelectorAll('[data-edit-mood]').forEach(b => {
      b.addEventListener('click', () => openMoodFormModal(b.dataset.editMood));
    });
  }

  function openMoodFormModal(moodId) {
    const existing = moodId ? state.moods.find(m => m.id === moodId) : null;
    let chosenColor = existing?.color || PALETTE[2].main;

    openModal(`
      <h3 class="card-title" style="margin-bottom:12px;">${existing ? 'Editar sentimento' : 'Novo sentimento'}</h3>
      <div class="form-group">
        <label class="form-label">Nome</label>
        <input type="text" id="moodNameField" value="${escHtml(existing?.name || '')}" placeholder="Ex.: Inspirada" />
      </div>
      <div class="form-group">
        <label class="form-label">Emoji (digite ou escolha do teclado do celular)</label>
        <input type="text" id="moodEmojiInput" value="${escHtml(existing?.emoji || '💜')}" placeholder="Toque aqui para usar qualquer emoji" />
      </div>
      <div class="form-group">
        <label class="form-label">Cor</label>
        <div class="swatch-grid" id="moodColorGrid">
          ${PALETTE.map(p => `
            <button type="button" class="swatch-btn ${p.main === chosenColor ? 'selected' : ''}" data-col="${p.main}" style="background:${p.main};" title="${escHtml(p.name)}"></button>
          `).join('')}
        </div>
      </div>
      <div style="display:flex;justify-content:space-between;gap:8px;margin-top:14px;">
        ${existing ? `<button type="button" class="btn btn-danger" id="deleteMoodBtn">Excluir</button>` : '<div></div>'}
        <div style="display:flex;gap:8px;">
          <button type="button" class="btn btn-soft" id="cancelMoodModal">Cancelar</button>
          <button type="button" class="btn btn-primary" id="saveMoodModal">Salvar</button>
        </div>
      </div>
    `);

    document.querySelectorAll('#moodColorGrid .swatch-btn').forEach(b => b.addEventListener('click', () => {
      chosenColor = b.dataset.col;
      document.querySelectorAll('#moodColorGrid .swatch-btn').forEach(x => x.classList.remove('selected'));
      b.classList.add('selected');
    }));
    document.getElementById('cancelMoodModal').addEventListener('click', closeModal);
    document.getElementById('deleteMoodBtn')?.addEventListener('click', () => {
      saveState({ ...state, moods: state.moods.filter(m => m.id !== moodId) });
      closeModal();
      showToast('Sentimento removido.');
      renderMain();
    });
    document.getElementById('saveMoodModal').addEventListener('click', () => {
      const name = document.getElementById('moodNameField').value.trim();
      const emoji = document.getElementById('moodEmojiInput').value.trim() || '💜';
      if (!name) return showToast('Informe o nome do sentimento.');
      const nextMoods = existing
        ? state.moods.map(m => m.id === moodId ? { ...m, name, emoji, color: chosenColor } : m)
        : [...state.moods, { id: uid('mood'), name, emoji, color: chosenColor }];
      saveState({ ...state, moods: nextMoods });
      closeModal();
      showToast('Sentimento salvo!');
      renderMain();
    });
  }

  function renderFinancasTab() {
    const ymPrefix = `${finCalYear}-${String(finCalMonth + 1).padStart(2, '0')}`;
    const monthEntries = state.finance.entries.filter(e => e.date.startsWith(ymPrefix));
    const totalMonth = monthEntries.reduce((s, e) => s + Number(e.amount || 0), 0);
    const budget = Number(state.finance.monthlyBudget || 0);
    const overBudget = budget > 0 && totalMonth > budget;
    const pct = budget > 0 ? Math.min(100, Math.round((totalMonth / budget) * 100)) : 0;

    const r = 42;
    const c = 2 * Math.PI * r;
    const offset = c * (1 - pct / 100);
    const ringColor = overBudget ? '#DC5356' : '#7E57C2';

    const weekDates = getWeekDatesSundayToSaturday(selectedDate);
    const weekTotal = state.finance.entries
      .filter(e => weekDates.includes(e.date))
      .reduce((s, e) => s + Number(e.amount || 0), 0);

    const dayEntries = state.finance.entries.filter(e => e.date === selectedDate);
    const dayTotal = dayEntries.reduce((s, e) => s + Number(e.amount || 0), 0);

    const firstDay = new Date(finCalYear, finCalMonth, 1).getDay();
    const daysInMonth = new Date(finCalYear, finCalMonth + 1, 0).getDate();
    let calCells = '';
    for (let i = 0; i < firstDay; i++) calCells += `<div></div>`;
    for (let d = 1; d <= daysInMonth; d++) {
      const dStr = `${ymPrefix}-${String(d).padStart(2, '0')}`;
      const sumDay = state.finance.entries.filter(e => e.date === dStr).reduce((s, e) => s + Number(e.amount || 0), 0);
      calCells += `
        <div class="month-cell ${dStr === selectedDate ? 'selected' : ''}" data-fin-date="${dStr}">
          <span style="font-size:0.8rem;font-weight:800;">${d}</span>
          ${sumDay > 0 ? `<span style="font-size:0.65rem;font-weight:800;color:#6D44B8;">R$${Math.round(sumDay)}</span>` : ''}
        </div>
      `;
    }

    return `
      <div class="section-stack">
        <section class="card">
          <div class="card-header">
            <h2 class="card-title">💰 Orçamento de ${MONTHS_PT[finCalMonth]} ${finCalYear}</h2>
            <div style="display:flex;gap:6px;">
              <button type="button" class="btn btn-sm btn-soft" id="editBudgetBtn">⚙️ Orçamento e Categorias</button>
              <button type="button" class="btn btn-sm btn-primary" id="newExpenseBtn">+ Gasto</button>
            </div>
          </div>

          <div style="display:flex;align-items:center;gap:18px;flex-wrap:wrap;">
            <svg width="106" height="106" viewBox="0 0 106 106">
              <circle cx="53" cy="53" r="${r}" fill="none" stroke="#EDE4F7" stroke-width="11"/>
              <circle cx="53" cy="53" r="${r}" fill="none" stroke="${ringColor}" stroke-width="11"
                stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}"
                stroke-linecap="round" transform="rotate(-90 53 53)"/>
              <text x="53" y="57" text-anchor="middle" font-size="16" font-weight="800" fill="#2F2344">${pct}%</text>
            </svg>

            <div style="flex:1;min-width:200px;">
              <div style="font-size:1.3rem;font-weight:800;color:${overBudget ? 'var(--danger)' : 'var(--purple-deeper)'};">
                R$ ${totalMonth.toFixed(2)} <span class="muted" style="font-size:0.9rem;">/ R$ ${budget.toFixed(2)}</span>
              </div>
              <div style="margin-top:4px;font-weight:700;color:${overBudget ? 'var(--danger)' : 'var(--success)'};">
                ${overBudget
                  ? `⚠️ Limite ultrapassado em R$ ${(totalMonth - budget).toFixed(2)}`
                  : `Restam R$ ${Math.max(0, budget - totalMonth).toFixed(2)} no mês`}
              </div>
              <div class="muted" style="margin-top:6px;">
                Dia (${formatDateBR(selectedDate)}): <strong>R$ ${dayTotal.toFixed(2)}</strong> · Semana (Dom–Sáb): <strong>R$ ${weekTotal.toFixed(2)}</strong>
              </div>
            </div>
          </div>
        </section>

        ${renderCategoryDonutCard('📊 Por Categoria no Mês', state.finance.categories, monthEntries, totalMonth)}

        <section class="card">
          <div class="card-header">
            <h3 class="card-title">📅 Calendário Financeiro</h3>
            <div style="display:flex;gap:6px;">
              <button type="button" class="icon-btn" id="finPrevMonth">‹</button>
              <button type="button" class="icon-btn" id="finNextMonth">›</button>
            </div>
          </div>
          <div class="month-grid-header">
            ${WEEKDAYS_SHORT.map(w => `<span>${w}</span>`).join('')}
          </div>
          <div class="month-grid" style="margin-bottom:14px;">${calCells}</div>

          <h4 style="font-weight:800;margin-bottom:8px;">Lançamentos de ${formatDateBR(selectedDate)}</h4>
          ${dayEntries.length === 0
            ? `<p class="muted">Nenhum lançamento nesta data.</p>`
            : `<div style="display:flex;flex-direction:column;gap:8px;">
                ${dayEntries.map(entry => {
                  const cat = state.finance.categories.find(c => c.id === entry.categoryId);
                  return `
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px;border-radius:12px;background:#FAF6FF;border:1px solid var(--border-soft);">
                      <div style="display:flex;align-items:center;gap:8px;">
                        <span class="donut-dot" style="background:${escHtml(cat?.color || '#7E57C2')};"></span>
                        <div>
                          <div style="font-weight:800;">R$ ${Number(entry.amount).toFixed(2)} · ${escHtml(cat?.name || 'Categoria')}</div>
                          <div class="muted" style="font-size:0.82rem;">
                            ${entry.description ? `${escHtml(entry.description)} · ` : ''}Planejado: <strong>${escHtml(entry.planning)}</strong>
                          </div>
                        </div>
                      </div>
                      <button type="button" class="icon-btn" style="width:30px;height:30px;font-size:0.85rem;" data-edit-expense="${entry.id}">✏️</button>
                    </div>
                  `;
                }).join('')}
              </div>`
          }
        </section>
      </div>
    `;
  }

  function bindFinancasEvents(container) {
    document.getElementById('newExpenseBtn')?.addEventListener('click', () => openExpenseModal(null));
    document.getElementById('editBudgetBtn')?.addEventListener('click', openFinanceSettingsModal);
    document.getElementById('finPrevMonth')?.addEventListener('click', () => {
      finCalMonth--;
      if (finCalMonth < 0) { finCalMonth = 11; finCalYear--; }
      renderMain();
    });
    document.getElementById('finNextMonth')?.addEventListener('click', () => {
      finCalMonth++;
      if (finCalMonth > 11) { finCalMonth = 0; finCalYear++; }
      renderMain();
    });
    container.querySelectorAll('[data-fin-date]').forEach(el => {
      el.addEventListener('click', () => setSelectedDate(el.dataset.finDate));
    });
    container.querySelectorAll('[data-edit-expense]').forEach(el => {
      el.addEventListener('click', () => openExpenseModal(el.dataset.editExpense));
    });
  }

  function openExpenseModal(expenseId) {
    const existing = expenseId ? state.finance.entries.find(e => e.id === expenseId) : null;
    openModal(`
      <h3 class="card-title" style="margin-bottom:12px;">${existing ? 'Editar lançamento' : 'Novo lançamento'}</h3>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Valor (R$)</label>
          <input type="number" step="0.01" id="expAmount" value="${existing ? existing.amount : ''}" placeholder="0,00" />
        </div>
        <div class="form-group">
          <label class="form-label">Data</label>
          <input type="date" id="expDate" value="${existing ? existing.date : selectedDate}" />
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Categoria</label>
        <select id="expCat">
          ${state.finance.categories.map(c => `
            <option value="${escHtml(c.id)}" ${existing?.categoryId === c.id ? 'selected' : ''}>${escHtml(c.name)}</option>
          `).join('')}
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Foi planejado?</label>
        <select id="expPlan">
          ${state.finance.planningOptions.map(opt => `
            <option value="${escHtml(opt)}" ${existing?.planning === opt ? 'selected' : ''}>${escHtml(opt)}</option>
          `).join('')}
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Descrição (opcional)</label>
        <input type="text" id="expDesc" value="${escHtml(existing?.description || '')}" placeholder="Ex.: Almoço, uber, feira..." />
      </div>
      <div style="display:flex;justify-content:space-between;gap:8px;margin-top:14px;">
        ${existing ? `<button type="button" class="btn btn-danger" id="delExpenseBtn">Excluir</button>` : '<div></div>'}
        <div style="display:flex;gap:8px;">
          <button type="button" class="btn btn-soft" id="cancelExpModal">Cancelar</button>
          <button type="button" class="btn btn-primary" id="saveExpModal">Salvar</button>
        </div>
      </div>
    `);

    document.getElementById('cancelExpModal').addEventListener('click', closeModal);
    document.getElementById('delExpenseBtn')?.addEventListener('click', () => {
      saveState({
        ...state,
        finance: {
          ...state.finance,
          entries: state.finance.entries.filter(e => e.id !== expenseId)
        }
      });
      closeModal();
      showToast('Lançamento excluído.');
      renderMain();
    });
    document.getElementById('saveExpModal').addEventListener('click', () => {
      const amount = parseFloat(document.getElementById('expAmount').value);
      const date = document.getElementById('expDate').value || selectedDate;
      const categoryId = document.getElementById('expCat').value;
      const planning = document.getElementById('expPlan').value;
      const description = document.getElementById('expDesc').value.trim();

      if (!(amount > 0)) return showToast('Informe um valor maior que zero.');

      const nextEntries = existing
        ? state.finance.entries.map(e => e.id === expenseId ? { ...e, amount, date, categoryId, planning, description } : e)
        : [...state.finance.entries, { id: uid('fin'), amount, date, categoryId, planning, description }];

      saveState({
        ...state,
        finance: { ...state.finance, entries: nextEntries }
      });
      closeModal();
      showToast('Lançamento salvo!');
      renderMain();
    });
  }

  function openFinanceSettingsModal() {
    let tempCats = state.finance.categories.map(c => ({ ...c }));
    let newCatColor = PALETTE[tempCats.length % PALETTE.length].main;
    let activeColorPickerCatId = null;

    function renderFinCatRows() {
      const listEl = document.getElementById('finCatList');
      if (!listEl) return;
      listEl.innerHTML = tempCats.map(c => `
        <div style="background:#FAF6FF;border:1px solid var(--border-soft);border-radius:12px;padding:8px;" data-cat-row="${c.id}">
          <div style="display:grid;grid-template-columns:32px 1fr 96px 32px;gap:6px;align-items:center;">
            <button type="button" class="swatch-btn" data-pick-cat-color="${c.id}"
              style="width:28px;height:28px;background:${escHtml(c.color || '#7E57C2')};" title="Escolher cor da categoria"></button>
            <input type="text" value="${escHtml(c.name)}" class="cat-name-inp" />
            <input type="number" value="${c.budget}" class="cat-bud-inp" placeholder="Limite" />
            <button type="button" class="btn btn-sm btn-danger" data-del-cat="${c.id}" style="padding:5px 8px;">✕</button>
          </div>
          ${activeColorPickerCatId === c.id ? `
            <div class="swatch-grid" style="margin-top:8px;padding-top:8px;border-top:1px dashed var(--border-soft);">
              ${PALETTE.map(p => `
                <button type="button" class="swatch-btn ${p.main === c.color ? 'selected' : ''}"
                  data-set-cat-color="${c.id}" data-col="${p.main}"
                  style="width:24px;height:24px;background:${p.main};" title="${escHtml(p.name)}"></button>
              `).join('')}
            </div>
          ` : ''}
        </div>
      `).join('');

      listEl.querySelectorAll('[data-pick-cat-color]').forEach(btn => {
        btn.addEventListener('click', () => {
          syncTempFromDom();
          const cid = btn.dataset.pickCatColor;
          activeColorPickerCatId = activeColorPickerCatId === cid ? null : cid;
          renderFinCatRows();
        });
      });

      listEl.querySelectorAll('[data-set-cat-color]').forEach(btn => {
        btn.addEventListener('click', () => {
          syncTempFromDom();
          const cid = btn.dataset.setCatColor;
          const cat = tempCats.find(x => x.id === cid);
          if (cat) cat.color = btn.dataset.col;
          activeColorPickerCatId = null;
          renderFinCatRows();
        });
      });

      listEl.querySelectorAll('[data-del-cat]').forEach(b => {
        b.addEventListener('click', () => {
          syncTempFromDom();
          if (tempCats.length <= 1) return showToast('Mantenha pelo menos 1 categoria.');
          tempCats = tempCats.filter(c => c.id !== b.dataset.delCat);
          renderFinCatRows();
        });
      });
    }

    function syncTempFromDom() {
      document.querySelectorAll('[data-cat-row]').forEach(row => {
        const id = row.dataset.catRow;
        const cat = tempCats.find(c => c.id === id);
        if (cat) {
          cat.name = row.querySelector('.cat-name-inp').value.trim() || cat.name;
          cat.budget = Number(row.querySelector('.cat-bud-inp').value) || 0;
        }
      });
    }

    openModal(`
      <h3 class="card-title" style="margin-bottom:12px;">Orçamentos e Categorias</h3>
      <div class="form-group">
        <label class="form-label">Orçamento Mensal Geral (R$)</label>
        <input type="number" step="0.01" id="monthlyBudgetInput" value="${state.finance.monthlyBudget}" />
      </div>

      <h4 class="form-label" style="margin:12px 0 6px;">Categorias de Gastos (toque na bolinha colorida para mudar a cor)</h4>
      <div id="finCatList" style="display:flex;flex-direction:column;gap:8px;margin-bottom:12px;"></div>

      <div style="background:#FAF6FF;border:1px solid var(--border-soft);border-radius:12px;padding:10px;margin-bottom:14px;">
        <div class="form-label" style="font-size:0.82rem;margin-bottom:6px;">Adicionar nova categoria</div>
        <div style="display:flex;gap:6px;margin-bottom:8px;">
          <input type="text" id="newCatName" placeholder="Nome da categoria" />
          <input type="number" id="newCatBudget" placeholder="Orçamento" style="max-width:110px;" />
          <button type="button" class="btn btn-sm btn-soft" id="addCatBtn">+ Add</button>
        </div>
        <div class="swatch-grid" id="newCatColorGrid">
          ${PALETTE.slice(0, 16).map(p => `
            <button type="button" class="swatch-btn ${p.main === newCatColor ? 'selected' : ''}"
              data-new-cat-col="${p.main}" style="width:24px;height:24px;background:${p.main};" title="${escHtml(p.name)}"></button>
          `).join('')}
        </div>
      </div>

      <h4 class="form-label" style="margin:10px 0 6px;">Opções de Planejamento (separadas por vírgula)</h4>
      <input type="text" id="planningOptsInput" value="${escHtml(state.finance.planningOptions.join(', '))}" />

      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:16px;">
        <button type="button" class="btn btn-soft" id="closeFinSetBtn">Cancelar</button>
        <button type="button" class="btn btn-primary" id="saveFinSetBtn">Salvar</button>
      </div>
    `);

    renderFinCatRows();

    document.querySelectorAll('#newCatColorGrid .swatch-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        newCatColor = btn.dataset.newCatCol;
        document.querySelectorAll('#newCatColorGrid .swatch-btn').forEach(x => x.classList.remove('selected'));
        btn.classList.add('selected');
      });
    });

    document.getElementById('addCatBtn').addEventListener('click', () => {
      const name = document.getElementById('newCatName').value.trim();
      const budget = Number(document.getElementById('newCatBudget').value) || 0;
      if (!name) return showToast('Digite o nome da nova categoria.');
      syncTempFromDom();
      const newCat = { id: uid('cat'), name, budget, color: newCatColor };
      tempCats.push(newCat);
      renderFinCatRows();
      document.getElementById('newCatName').value = '';
      document.getElementById('newCatBudget').value = '';
    });

    document.getElementById('closeFinSetBtn').addEventListener('click', closeModal);
    document.getElementById('saveFinSetBtn').addEventListener('click', () => {
      syncTempFromDom();
      const monthlyBudget = Number(document.getElementById('monthlyBudgetInput').value) || 0;
      const planningOptions = document.getElementById('planningOptsInput').value
        .split(',').map(s => s.trim()).filter(Boolean);
      saveState({
        ...state,
        finance: {
          ...state.finance,
          monthlyBudget,
          categories: tempCats,
          planningOptions: planningOptions.length ? planningOptions : [...PLANNING_OPTIONS]
        }
      });
      closeModal();
      showToast('Configurações financeiras salvas!');
      renderMain();
    });
  }

  function renderDiarioTab() {
    const entry = state.diary[selectedDate] || { title: '', text: '' };
    const pastDates = Object.keys(state.diary)
      .filter(d => state.diary[d]?.text?.trim() || state.diary[d]?.title?.trim())
      .sort()
      .reverse();

    return `
      <div class="section-stack">
        <section class="card">
          <div class="card-header">
            <h2 class="card-title">📔 Diário · ${formatDateBR(selectedDate)}</h2>
          </div>
          <div class="form-group">
            <label class="form-label" for="diaryTitleInput">Título do registro (opcional)</label>
            <input type="text" id="diaryTitleInput" value="${escHtml(entry.title || '')}" placeholder="Dê um título para este dia ou reflexão..." />
          </div>
          <div class="form-group">
            <textarea id="diaryTextArea" rows="6" placeholder="Escreva suas reflexões, acontecimentos ou observações do dia...">${escHtml(entry.text || '')}</textarea>
          </div>
          <button type="button" class="btn btn-primary" id="saveDiaryBtn">Salvar página do diário</button>
        </section>

        <section class="card">
          <h3 class="card-title" style="margin-bottom:10px;">🗓️ Registros anteriores</h3>
          ${pastDates.length === 0
            ? `<p class="muted">Nenhuma anotação no diário ainda.</p>`
            : `<div style="display:flex;flex-direction:column;gap:8px;">
                ${pastDates.map(dStr => {
                  const item = state.diary[dStr];
                  return `
                    <div style="padding:10px;border-radius:12px;background:#FAF6FF;border:1px solid var(--border-soft);cursor:pointer;" data-diary-date="${dStr}">
                      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                        <div style="font-weight:800;color:var(--purple-deeper);">
                          ${item.title ? escHtml(item.title) : formatDateBR(dStr)}
                        </div>
                        <span class="muted" style="font-size:0.78rem;font-weight:700;">${formatDateBR(dStr)}</span>
                      </div>
                      ${item.text ? `<div class="muted" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px;">${escHtml(item.text)}</div>` : ''}
                    </div>
                  `;
                }).join('')}
              </div>`
          }
        </section>
      </div>
    `;
  }

  function openTabFormModal(tabId = null) {
    const existing = tabId ? state.tabs.find(t => t.id === tabId) : null;
    let selectedColorObj = PALETTE.find(p => p.main === existing?.color) || PALETTE[34];
    let selectedIcon = existing?.icon || '🌸';

    openModal(`
      <h3 class="card-title" style="margin-bottom:12px;">${existing ? 'Editar Aba' : 'Criar Nova Aba'}</h3>
      <div class="form-group">
        <label class="form-label">Nome da aba</label>
        <input type="text" id="tabNameInput" value="${escHtml(existing?.name || '')}" placeholder="Ex.: Estudos, Casa, Autocuidado" />
      </div>
      <div class="form-group">
        <label class="form-label">Ícone / Emoji (qualquer emoji do teclado ou atalho)</label>
        <input type="text" id="tabIconInput" value="${escHtml(selectedIcon)}" placeholder="Digite ou cole qualquer emoji" style="margin-bottom:8px;" />
        <div class="emoji-grid" id="tabIconGrid">
          ${QUICK_EMOJIS.map(ic => `
            <button type="button" class="emoji-btn ${ic === selectedIcon ? 'selected' : ''}" data-ic="${ic}">${ic}</button>
          `).join('')}
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Cor da aba</label>
        <div class="swatch-grid" id="tabColorGrid">
          ${PALETTE.map(p => `
            <button type="button" class="swatch-btn ${p.main === selectedColorObj.main ? 'selected' : ''}"
              data-main="${p.main}" data-soft="${p.soft}" style="background:${p.main};" title="${escHtml(p.name)}"></button>
          `).join('')}
        </div>
      </div>
      <div style="display:flex;justify-content:space-between;gap:8px;margin-top:16px;">
        ${existing && !existing.system ? `<button type="button" class="btn btn-danger" id="deleteTabBtn">Excluir aba</button>` : '<div></div>'}
        <div style="display:flex;gap:8px;">
          <button type="button" class="btn btn-soft" id="cancelTabBtn">Cancelar</button>
          <button type="button" class="btn btn-primary" id="saveTabBtn">Salvar</button>
        </div>
      </div>
    `);

    const tabIconInput = document.getElementById('tabIconInput');
    document.querySelectorAll('#tabIconGrid .emoji-btn').forEach(b => b.addEventListener('click', () => {
      selectedIcon = b.dataset.ic;
      tabIconInput.value = selectedIcon;
      document.querySelectorAll('#tabIconGrid .emoji-btn').forEach(x => x.classList.remove('selected'));
      b.classList.add('selected');
    }));

    document.querySelectorAll('#tabColorGrid .swatch-btn').forEach(b => b.addEventListener('click', () => {
      selectedColorObj = { main: b.dataset.main, soft: b.dataset.soft };
      document.querySelectorAll('#tabColorGrid .swatch-btn').forEach(x => x.classList.remove('selected'));
      b.classList.add('selected');
    }));

    document.getElementById('cancelTabBtn').addEventListener('click', closeModal);

    document.getElementById('deleteTabBtn')?.addEventListener('click', () => {
      const nextTabs = state.tabs.filter(t => t.id !== tabId);
      const nextTrackers = state.trackers.map(tr => tr.tabId === tabId ? { ...tr, tabId: '' } : tr);
      saveState({ ...state, tabs: nextTabs, trackers: nextTrackers });
      if (activeTabId === tabId) activeTabId = 'todos';
      closeModal();
      showToast('Aba excluída. Os trackers foram mantidos em Todos.');
      renderAll();
    });

    document.getElementById('saveTabBtn').addEventListener('click', () => {
      const name = document.getElementById('tabNameInput').value.trim();
      const icon = (tabIconInput.value || '').trim() || '📌';
      if (!name) return showToast('Digite um nome para a aba.');

      if (existing) {
        const nextTabs = state.tabs.map(t =>
          t.id === tabId
            ? { ...t, name, icon, color: selectedColorObj.main, softColor: selectedColorObj.soft }
            : t
        );
        saveState({ ...state, tabs: nextTabs });
        closeModal();
        showToast('Aba atualizada!');
        renderAll();
      } else {
        const newTab = {
          id: uid('tab'),
          name,
          icon,
          color: selectedColorObj.main,
          softColor: selectedColorObj.soft,
          system: false
        };
        saveState({ ...state, tabs: [...state.tabs, newTab] });
        activeTabId = newTab.id;
        closeModal();
        showToast(`Aba "${name}" criada!`);
        renderAll();
      }
    });
  }

  function openTrackerFormModal(trackerId = null) {
    const existing = trackerId ? state.trackers.find(t => t.id === trackerId) : null;
    const defaultTabId = existing
      ? (existing.tabId || '')
      : (!['inicio', 'todos', 'ciclo', 'financas', 'humor', 'diario'].includes(activeTabId) ? activeTabId : '');

    let selectedIcon = existing?.icon || '🎯';
    let selectedColorObj = PALETTE.find(p => p.main === existing?.color) || PALETTE[34];
    let selectedMods = existing?.modalities ? [...existing.modalities] : ['boolean'];
    let currentViz = existing?.visualization || 'calendar';
    let vizManuallyChosen = !!existing;
    let heatmapTiers = Array.isArray(existing?.heatmapTiers) && existing.heatmapTiers.length >= 4
      ? existing.heatmapTiers.map(t => ({ ...t }))
      : defaultHeatmapTiers(selectedColorObj.main, 4);

    const assignableTabs = state.tabs.filter(t => !['inicio', 'todos', 'ciclo', 'financas', 'humor', 'diario'].includes(t.id));

    function renderHeatmapEditorRows() {
      const listEl = document.getElementById('heatmapTiersList');
      const addBtn = document.getElementById('addHeatmapTierBtn');
      if (!listEl) return;
      const recolored = buildHeatmapPalette(selectedColorObj.main, heatmapTiers.length);
      heatmapTiers = heatmapTiers.map((tier, idx) => ({ ...tier, color: recolored[idx] }));

      listEl.innerHTML = heatmapTiers.map((tier, idx) => `
        <div class="heatmap-tier-row">
          <span class="heatmap-tier-swatch" style="background:${escHtml(tier.color)};" title="${idx === 0 ? 'Mais forte' : idx === heatmapTiers.length - 1 ? 'Mais clara' : `Nível ${idx + 1}`}"></span>
          <input type="text" maxlength="20" class="hm-label-inp" data-hm-idx="${idx}"
            value="${escHtml(tier.label)}" placeholder="Legenda (até 20 car.)" />
          ${heatmapTiers.length > 4
            ? `<button type="button" class="icon-btn" style="width:28px;height:28px;font-size:0.8rem;" data-rm-hm="${idx}" title="Remover faixa">✕</button>`
            : `<span style="text-align:center;font-size:0.72rem;color:var(--text-muted);">${idx === 0 ? 'Forte' : idx === heatmapTiers.length - 1 ? 'Clara' : ''}</span>`
          }
        </div>
      `).join('');

      listEl.querySelectorAll('.hm-label-inp').forEach(inp => {
        inp.addEventListener('input', () => {
          const i = Number(inp.dataset.hmIdx);
          heatmapTiers[i].label = inp.value.slice(0, 20);
        });
      });

      listEl.querySelectorAll('[data-rm-hm]').forEach(btn => {
        btn.addEventListener('click', () => {
          const i = Number(btn.dataset.rmHm);
          heatmapTiers.splice(i, 1);
          renderHeatmapEditorRows();
        });
      });

      if (addBtn) {
        addBtn.disabled = heatmapTiers.length >= 10;
        addBtn.textContent = heatmapTiers.length >= 10
          ? 'Limite de 10 caixas atingido'
          : `+ Adicionar caixa (${heatmapTiers.length}/10)`;
      }
    }

    openModal(`
      <h3 class="card-title" style="margin-bottom:12px;">${existing ? 'Editar Tracker' : 'Criar Tracker'}</h3>

      <div class="form-group">
        <label class="form-label">Nome do tracker *</label>
        <input type="text" id="trkNameInput" value="${escHtml(existing?.name || '')}" placeholder="Ex.: Meditar, Caminhada, Ler..." />
      </div>

      <div class="form-group">
        <label class="form-label">Descrição (opcional)</label>
        <input type="text" id="trkDescInput" value="${escHtml(existing?.description || '')}" placeholder="Observação curta" />
      </div>

      <div class="form-group">
        <label class="form-label">Aba (opcional — pode deixar Sem aba)</label>
        <select id="trkTabSelect">
          <option value="" ${defaultTabId === '' ? 'selected' : ''}>Sem aba (aparece em Todos)</option>
          ${assignableTabs.map(t => `
            <option value="${escHtml(t.id)}" ${defaultTabId === t.id ? 'selected' : ''}>${escHtml(t.icon)} ${escHtml(t.name)}</option>
          `).join('')}
        </select>
      </div>

      <div class="form-group">
        <label class="form-label">Ícone / Emoji (qualquer emoji do celular)</label>
        <input type="text" id="trkIconInput" value="${escHtml(selectedIcon)}" placeholder="Digite ou cole qualquer emoji" style="margin-bottom:8px;" />
        <div class="emoji-grid" id="trkIconGrid">
          ${QUICK_EMOJIS.map(ic => `
            <button type="button" class="emoji-btn ${ic === selectedIcon ? 'selected' : ''}" data-ic="${ic}">${ic}</button>
          `).join('')}
        </div>
      </div>

      <div class="form-group">
        <label class="form-label">Cor do tracker</label>
        <div class="swatch-grid" id="trkColorGrid">
          ${PALETTE.map(p => `
            <button type="button" class="swatch-btn ${p.main === selectedColorObj.main ? 'selected' : ''}"
              data-main="${p.main}" data-soft="${p.soft}" style="background:${p.main};" title="${escHtml(p.name)}"></button>
          `).join('')}
        </div>
      </div>

      <div class="form-group">
        <label class="form-label">Formas de registro (escolha 1 ou mais)</label>
        <div style="display:flex;flex-direction:column;gap:6px;background:#FAF6FF;padding:10px;border-radius:12px;">
          ${MODALITIES_META.map(m => `
            <label style="display:flex;align-items:center;gap:8px;font-size:0.9rem;cursor:pointer;">
              <input type="checkbox" class="mod-checkbox" value="${m.id}" ${selectedMods.includes(m.id) ? 'checked' : ''} />
              <span>${escHtml(m.label)}</span>
            </label>
          `).join('')}
        </div>
      </div>

      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Passo do contador (+ / -)</label>
          <input type="number" min="0.01" step="any" id="trkCounterStepInput" value="${existing?.counterStep || 1}" />
        </div>
        <div class="form-group">
          <label class="form-label">Unidade (opcional)</label>
          <input type="text" id="trkUnitInput" value="${escHtml(existing?.unit || '')}" placeholder="Ex.: ml, min, h" />
        </div>
        <div class="form-group">
          <label class="form-label">Máximo do slider</label>
          <input type="number" id="trkMaxInput" value="${existing?.numberMax || 100}" />
        </div>
      </div>

      <div class="form-group" id="checklistConfigGroup" style="${selectedMods.includes('checklist') ? '' : 'display:none;'}">
        <label class="form-label">Etapas do checklist (separadas por vírgula)</label>
        <input type="text" id="trkChecklistInput" value="${escHtml((existing?.checklistItems || []).join(', '))}" placeholder="Ex.: Etapa 1, Etapa 2, Etapa 3" />
      </div>

      <div style="background:#FAF6FF;border:1px solid var(--border-soft);border-radius:14px;padding:12px;margin-bottom:12px;">
        <div class="form-label" style="margin-bottom:8px;">🎯 Meta do tracker</div>
        <div class="form-row">
          <div class="form-group" style="margin-bottom:8px;">
            <label class="form-label">Período</label>
            <select id="trkGoalPeriodSelect">
              ${['Dia', 'Semana', 'Mês', 'Ano'].map(p => `
                <option value="${p}" ${(existing?.goalPeriod || 'Dia') === p ? 'selected' : ''}>${p}</option>
              `).join('')}
            </select>
          </div>

          <div class="form-group" id="trkGoalModeGroup" style="margin-bottom:8px;${(existing?.goalPeriod || 'Dia') === 'Semana' ? '' : 'display:none;'}">
            <label class="form-label">Formato na semana</label>
            <select id="trkGoalModeSelect">
              <option value="count" ${(existing?.goalMode || 'count') === 'count' ? 'selected' : ''}>Quantidade (ex.: 3 dias)</option>
              <option value="fixed_days" ${existing?.goalMode === 'fixed_days' ? 'selected' : ''}>Dias fixos (ex.: Seg, Qua, Sex)</option>
            </select>
          </div>
        </div>

        <div class="form-row" id="trkGoalAmountRow" style="${(existing?.goalPeriod === 'Semana' && existing?.goalMode === 'fixed_days') ? 'display:none;' : ''}">
          <div class="form-group" style="margin-bottom:8px;">
            <label class="form-label">Quantidade (X de tempo/vezes)</label>
            <input type="number" min="0" step="any" id="trkGoalAmountInput" value="${existing?.goalAmount || ''}" placeholder="Ex.: 2, 3, 15..." />
          </div>
          <div class="form-group" style="margin-bottom:8px;">
            <label class="form-label">Unidade da meta</label>
            <select id="trkGoalTimeUnitSelect"></select>
          </div>
        </div>

        <div class="form-group" id="trkGoalFixedDaysGroup" style="margin-bottom:8px;${(existing?.goalPeriod === 'Semana' && existing?.goalMode === 'fixed_days') ? '' : 'display:none;'}">
          <label class="form-label">Escolha os dias fixos da semana</label>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            ${WEEKDAYS_SHORT.map((wName, wIdx) => {
              const checked = Array.isArray(existing?.goalFixedDays) && existing.goalFixedDays.map(Number).includes(wIdx);
              return `
                <label style="display:inline-flex;align-items:center;gap:5px;padding:6px 10px;border-radius:999px;background:#fff;border:1.5px solid var(--border-soft);font-size:0.84rem;font-weight:700;cursor:pointer;">
                  <input type="checkbox" class="goal-fixed-day-cb" value="${wIdx}" ${checked ? 'checked' : ''} />
                  <span>${wName}</span>
                </label>
              `;
            }).join('')}
          </div>
        </div>

        <div class="form-group" style="margin-bottom:8px;">
          <label class="form-label">Complemento / meta livre (opcional)</label>
          <input type="text" id="trkGoalTextInput" value="${escHtml(existing?.goalText || '')}" placeholder="Ex.: 1000 ml, 3 refeições tranquilas..." />
        </div>

        <div class="form-group" style="margin-bottom:0;">
          <label class="form-label">🎁 Recompensa caso a meta seja completamente realizada (opcional)</label>
          <input type="text" id="trkGoalRewardInput" value="${escHtml(existing?.goalReward || '')}" placeholder="Ex.: Assistir 1 episódio, comprar um livro..." />
        </div>
      </div>

      <div class="form-group">
        <label class="form-label">Visualização (sugerida automaticamente ao escolher o registro, mas editável)</label>
        <select id="trkVizSelect">
          ${VISUALIZATIONS_META.map(v => `
            <option value="${v.id}" ${currentViz === v.id ? 'selected' : ''}>${escHtml(v.label)}</option>
          `).join('')}
        </select>
      </div>

      <div class="form-group" id="heatmapConfigBox" style="${currentViz === 'heatmap' ? '' : 'display:none;'}">
        <label class="form-label">Faixas do Heatmap (mais forte → mais clara, até 20 caracteres cada)</label>
        <div id="heatmapTiersList" style="display:flex;flex-direction:column;gap:6px;margin-bottom:8px;"></div>
        <button type="button" class="btn btn-sm btn-soft" id="addHeatmapTierBtn">+ Adicionar caixa</button>
      </div>

      <div style="display:flex;justify-content:space-between;gap:8px;margin-top:16px;">
        ${existing ? `<button type="button" class="btn btn-danger" id="deleteTrkBtn">Excluir</button>` : '<div></div>'}
        <div style="display:flex;gap:8px;">
          <button type="button" class="btn btn-soft" id="cancelTrkBtn">Cancelar</button>
          <button type="button" class="btn btn-primary" id="saveTrkBtn">Salvar</button>
        </div>
      </div>
    `);

    const trkIconInput = document.getElementById('trkIconInput');
    const trkVizSelect = document.getElementById('trkVizSelect');
    const heatmapConfigBox = document.getElementById('heatmapConfigBox');
    const trkGoalPeriodSelect = document.getElementById('trkGoalPeriodSelect');
    const trkGoalModeGroup = document.getElementById('trkGoalModeGroup');
    const trkGoalModeSelect = document.getElementById('trkGoalModeSelect');
    const trkGoalAmountRow = document.getElementById('trkGoalAmountRow');
    const trkGoalTimeUnitSelect = document.getElementById('trkGoalTimeUnitSelect');
    const trkGoalFixedDaysGroup = document.getElementById('trkGoalFixedDaysGroup');

    function populateGoalUnits(preferredUnit = '') {
      const p = trkGoalPeriodSelect.value;
      const unitsByPeriod = {
        'Dia': ['horas', 'minutos', 'vezes', 'unidades'],
        'Semana': ['dias', 'horas', 'minutos', 'vezes'],
        'Mês': ['dias', 'horas', 'vezes'],
        'Ano': ['dias', 'meses', 'horas', 'vezes']
      };
      const opts = unitsByPeriod[p] || ['dias', 'horas', 'vezes'];
      const chosen = opts.includes(preferredUnit) ? preferredUnit : opts[0];
      trkGoalTimeUnitSelect.innerHTML = opts.map(u => `<option value="${u}" ${u === chosen ? 'selected' : ''}>${u}</option>`).join('');
    }

    function syncGoalBuilderVisibility() {
      const p = trkGoalPeriodSelect.value;
      const isWeek = p === 'Semana';
      trkGoalModeGroup.style.display = isWeek ? '' : 'none';
      const isFixedDays = isWeek && trkGoalModeSelect.value === 'fixed_days';
      trkGoalFixedDaysGroup.style.display = isFixedDays ? '' : 'none';
      trkGoalAmountRow.style.display = isFixedDays ? 'none' : '';
    }

    populateGoalUnits(existing?.goalTimeUnit || '');
    syncGoalBuilderVisibility();

    trkGoalPeriodSelect.addEventListener('change', () => {
      populateGoalUnits('');
      syncGoalBuilderVisibility();
    });
    trkGoalModeSelect.addEventListener('change', syncGoalBuilderVisibility);

    renderHeatmapEditorRows();

    document.querySelectorAll('#trkIconGrid .emoji-btn').forEach(b => b.addEventListener('click', () => {
      selectedIcon = b.dataset.ic;
      trkIconInput.value = selectedIcon;
      document.querySelectorAll('#trkIconGrid .emoji-btn').forEach(x => x.classList.remove('selected'));
      b.classList.add('selected');
    }));

    document.querySelectorAll('#trkColorGrid .swatch-btn').forEach(b => b.addEventListener('click', () => {
      selectedColorObj = { main: b.dataset.main, soft: b.dataset.soft };
      document.querySelectorAll('#trkColorGrid .swatch-btn').forEach(x => x.classList.remove('selected'));
      b.classList.add('selected');
      renderHeatmapEditorRows();
    }));

    document.querySelectorAll('.mod-checkbox').forEach(cb => cb.addEventListener('change', () => {
      const checked = Array.from(document.querySelectorAll('.mod-checkbox:checked')).map(x => x.value);
      document.getElementById('checklistConfigGroup').style.display = checked.includes('checklist') ? '' : 'none';
      if (!vizManuallyChosen && checked.length > 0) {
        const firstMeta = MODALITIES_META.find(m => m.id === checked[0]);
        if (firstMeta && firstMeta.suggestedViz) {
          currentViz = firstMeta.suggestedViz;
          trkVizSelect.value = currentViz;
          heatmapConfigBox.style.display = currentViz === 'heatmap' ? '' : 'none';
          if (currentViz === 'heatmap') renderHeatmapEditorRows();
        }
      }
    }));

    trkVizSelect.addEventListener('change', () => {
      vizManuallyChosen = true;
      currentViz = trkVizSelect.value;
      heatmapConfigBox.style.display = currentViz === 'heatmap' ? '' : 'none';
      if (currentViz === 'heatmap') renderHeatmapEditorRows();
    });

    document.getElementById('addHeatmapTierBtn').addEventListener('click', () => {
      if (heatmapTiers.length >= 10) return;
      const nextIdx = heatmapTiers.length;
      const fallbackLabels = ['e', 'f', 'g', 'h', 'i', 'j'];
      heatmapTiers.push({
        id: uid('tier'),
        label: fallbackLabels[nextIdx - 4] || String(nextIdx + 1),
        color: selectedColorObj.main
      });
      renderHeatmapEditorRows();
    });

    document.getElementById('cancelTrkBtn').addEventListener('click', closeModal);

    document.getElementById('deleteTrkBtn')?.addEventListener('click', () => {
      saveState({
        ...state,
        trackers: state.trackers.filter(t => t.id !== trackerId)
      });
      closeModal();
      showToast('Tracker excluído.');
      renderAll();
    });

    document.getElementById('saveTrkBtn').addEventListener('click', () => {
      const name = document.getElementById('trkNameInput').value.trim();
      if (!name) return showToast('Informe o nome do tracker.');

      const modalities = Array.from(document.querySelectorAll('.mod-checkbox:checked')).map(x => x.value);
      if (modalities.length === 0) return showToast('Escolha pelo menos uma forma de registro.');

      const prelimViz = trkVizSelect.value;
      const prelimGoal = document.getElementById('trkGoalTextInput').value.trim();
      const goalPeriod = trkGoalPeriodSelect.value;
      const goalMode = goalPeriod === 'Semana' ? trkGoalModeSelect.value : 'count';
      const goalAmount = Number(document.getElementById('trkGoalAmountInput').value) || 0;
      const goalTimeUnit = trkGoalTimeUnitSelect.value || 'dias';
      const goalFixedDays = Array.from(document.querySelectorAll('.goal-fixed-day-cb:checked')).map(cb => Number(cb.value));

      if (goalPeriod === 'Semana' && goalMode === 'fixed_days' && goalFixedDays.length === 0) {
        return showToast('Selecione pelo menos 1 dia fixo da semana para a meta.');
      }

      const hasAnyGoal = Boolean(prelimGoal || goalAmount > 0 || (goalPeriod === 'Semana' && goalMode === 'fixed_days' && goalFixedDays.length > 0));
      if (prelimViz === 'bar' && !hasAnyGoal) {
        return showToast('Informe uma meta para usar a barra de progresso.');
      }

      const icon = (trkIconInput.value || '').trim() || '🎯';
      const tabId = document.getElementById('trkTabSelect').value || '';
      const description = document.getElementById('trkDescInput').value.trim();
      const counterStep = Number(document.getElementById('trkCounterStepInput').value) > 0
        ? Number(document.getElementById('trkCounterStepInput').value)
        : 1;
      const unit = document.getElementById('trkUnitInput').value.trim();
      const numberMax = Number(document.getElementById('trkMaxInput').value) || 100;
      const goalText = document.getElementById('trkGoalTextInput').value.trim();
      const goalReward = document.getElementById('trkGoalRewardInput').value.trim();
      const visualization = trkVizSelect.value;
      const checklistItems = document.getElementById('trkChecklistInput').value
        .split(',').map(s => s.trim()).filter(Boolean);

      const finalPalette = buildHeatmapPalette(selectedColorObj.main, heatmapTiers.length);
      const cleanTiers = heatmapTiers.map((t, idx) => ({
        id: t.id || uid('tier'),
        label: String(t.label || '').trim().slice(0, 20),
        color: finalPalette[idx]
      }));

      const payload = {
        id: existing ? existing.id : uid('trk'),
        name,
        description,
        icon,
        color: selectedColorObj.main,
        softColor: getHabitColorScheme(selectedColorObj.main).soft,
        tabId,
        modalities,
        counterStep,
        unit,
        numberMax,
        goalText,
        goalReward,
        goalPeriod,
        goalMode,
        goalAmount,
        goalTimeUnit,
        goalFixedDays,
        visualization,
        checklistItems,
        heatmapTiers: cleanTiers
      };

      const nextTrackers = existing
        ? state.trackers.map(t => t.id === trackerId ? payload : t)
        : [...state.trackers, payload];

      saveState({ ...state, trackers: nextTrackers });
      closeModal();
      showToast(existing ? 'Tracker atualizado!' : 'Tracker criado!');
      renderAll();
    });
  }

  function openTrackerDetailModal(trackerId) {
    const trk = state.trackers.find(t => t.id === trackerId);
    if (!trk) return;
    const streak = computeStreak(trk, selectedDate);
    const scheme = getHabitColorScheme(trk.color);
    openModal(`
      <div class="card-header">
        <h3 class="card-title" style="color:${escHtml(scheme.dark)};">${escHtml(trk.icon)} ${escHtml(trk.name)}</h3>
        <button type="button" class="btn btn-sm" style="background:${escHtml(scheme.soft)};color:${escHtml(scheme.dark)};" id="detailEditBtn">✏️ Editar</button>
      </div>
      ${trk.description ? `<p class="muted" style="margin-bottom:10px;">${escHtml(trk.description)}</p>` : ''}
      <div class="kpi-grid" style="margin-bottom:12px;">
        <div class="kpi-box">
          <div class="muted">Sequência atual</div>
          <div class="kpi-value" style="color:${escHtml(scheme.dark)};">🔥 ${streak} dias</div>
        </div>
        <div class="kpi-box">
          <div class="muted">Meta</div>
          <div class="kpi-value" style="font-size:1rem;color:${escHtml(scheme.dark)};">${getTrackerGoalSummary(trk) ? escHtml(getTrackerGoalSummary(trk)) : 'Sem meta'}</div>
        </div>
      </div>
      ${renderTrackerVisualization(trk, false, false)}
      <div style="display:flex;justify-content:flex-end;margin-top:14px;">
        <button type="button" class="btn btn-primary" style="background:${escHtml(scheme.main)};color:${escHtml(scheme.contrastText)};" id="closeDetailBtn">Fechar</button>
      </div>
    `);
    document.getElementById('closeDetailBtn').addEventListener('click', closeModal);
    document.getElementById('detailEditBtn').addEventListener('click', () => openTrackerFormModal(trackerId));
  }

  function openBackupAndReorderModal() {
    const activeThemeHex = state.appThemeColor || '#7E57C2';
    openModal(`
      <h3 class="card-title" style="margin-bottom:12px;">⚙️ Configurações, Backup e Organização</h3>

      <div class="form-group">
        <label class="form-label">Cor do tema do app</label>
        <div class="swatch-grid" id="appThemeColorGrid">
          ${THEME_PALETTE.map(tp => `
            <button type="button" class="swatch-btn ${tp.main.toLowerCase() === activeThemeHex.toLowerCase() ? 'selected' : ''}"
              data-theme-hex="${tp.main}" style="background:${tp.main};" title="${escHtml(tp.name)}"></button>
          `).join('')}
        </div>
      </div>

      <div class="form-group">
        <label class="form-label">Backup dos seus dados (JSON)</label>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn btn-primary btn-sm" id="exportJsonBtn">⬇️ Exportar JSON</button>
          <label class="btn btn-soft btn-sm" style="cursor:pointer;">
            ⬆️ Importar JSON
            <input type="file" id="importJsonInput" accept=".json,application/json" style="display:none;" />
          </label>
        </div>
      </div>

      <div class="form-group">
        <label class="form-label">Ordem das abas</label>
        <div style="display:flex;flex-direction:column;gap:6px;">
          ${state.tabs.map((t, idx) => `
            <div style="display:flex;align-items:center;justify-content:space-between;padding:6px 10px;border-radius:10px;background:#FAF6FF;">
              <span>${escHtml(t.icon)} <strong>${escHtml(t.name)}</strong></span>
              <div style="display:flex;gap:4px;">
                <button type="button" class="icon-btn" style="width:28px;height:28px;font-size:0.85rem;" data-move-tab="${idx}" data-dir="-1">↑</button>
                <button type="button" class="icon-btn" style="width:28px;height:28px;font-size:0.85rem;" data-move-tab="${idx}" data-dir="1">↓</button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="form-group">
        <label class="form-label">Ordem dos trackers</label>
        <div style="display:flex;flex-direction:column;gap:6px;">
          ${state.trackers.map((tr, idx) => `
            <div style="display:flex;align-items:center;justify-content:space-between;padding:6px 10px;border-radius:10px;background:#FAF6FF;">
              <span>${escHtml(tr.icon)} <strong>${escHtml(tr.name)}</strong></span>
              <div style="display:flex;gap:4px;">
                <button type="button" class="icon-btn" style="width:28px;height:28px;font-size:0.85rem;" data-move-trk="${idx}" data-dir="-1">↑</button>
                <button type="button" class="icon-btn" style="width:28px;height:28px;font-size:0.85rem;" data-move-trk="${idx}" data-dir="1">↓</button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <div style="display:flex;justify-content:flex-end;margin-top:12px;">
        <button type="button" class="btn btn-primary" id="closeBackupBtn">Concluir</button>
      </div>
    `);

    document.querySelectorAll('#appThemeColorGrid .swatch-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const hex = btn.dataset.themeHex;
        applyAppThemeColor(hex);
        saveState({ ...state, appThemeColor: hex });
        document.querySelectorAll('#appThemeColorGrid .swatch-btn').forEach(x => x.classList.remove('selected'));
        btn.classList.add('selected');
        showToast('Cor do tema aplicada!');
      });
    });

    document.getElementById('closeBackupBtn').addEventListener('click', () => {
      closeModal();
      renderAll();
    });

    document.getElementById('exportJsonBtn').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `trackers-backup-${toDateStr(new Date())}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Backup JSON baixado!');
    });

    document.getElementById('importJsonInput').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const imported = JSON.parse(String(reader.result));
          if (!imported || !Array.isArray(imported.tabs) || !Array.isArray(imported.trackers)) {
            throw new Error('Formato inválido');
          }
          const filteredTabs = imported.tabs.filter(t => t.id !== 'evolucao');
          const nextState = { ...defaultState(), ...imported, tabs: filteredTabs };
          saveState(nextState);
          applyAppThemeColor(nextState.appThemeColor || '#7E57C2');
          closeModal();
          showToast('Backup restaurado com sucesso!');
          renderAll();
        } catch (err) {
          showToast('Arquivo JSON inválido.');
        }
      };
      reader.readAsText(file);
    });

    document.querySelectorAll('[data-move-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.moveTab);
        const dir = Number(btn.dataset.dir);
        const target = idx + dir;
        if (target < 0 || target >= state.tabs.length) return;
        const arr = [...state.tabs];
        [arr[idx], arr[target]] = [arr[target], arr[idx]];
        saveState({ ...state, tabs: arr });
        openBackupAndReorderModal();
      });
    });

    document.querySelectorAll('[data-move-trk]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.moveTrk);
        const dir = Number(btn.dataset.dir);
        const target = idx + dir;
        if (target < 0 || target >= state.trackers.length) return;
        const arr = [...state.trackers];
        [arr[idx], arr[target]] = [arr[target], arr[idx]];
        saveState({ ...state, trackers: arr });
        openBackupAndReorderModal();
      });
    });
  }

  function renderMain() {
    const main = document.getElementById('mainContent');
    const today = toDateStr(new Date());
    const pastBanner = selectedDate !== today
      ? `
        <div class="past-banner" style="margin-bottom:14px;">
          <span>📅 Visualizando/editando data: ${formatDateBR(selectedDate)}</span>
          <button type="button" class="btn btn-sm btn-primary" id="backToTodayBannerBtn">Voltar para hoje</button>
        </div>
      `
      : '';

    const activeTab = state.tabs.find(t => t.id === activeTabId) || state.tabs[0];
    if (!activeTab) return;

    if (activeTab.id === 'inicio') {
      main.innerHTML = pastBanner + renderInicio();
      bindInicioEvents(main);
    } else if (activeTab.id === 'ciclo') {
      main.innerHTML = pastBanner + renderCicloTab();
      bindCicloEvents(main);
    } else if (activeTab.id === 'humor') {
      main.innerHTML = pastBanner + renderHumorTab();
      bindHumorEvents(main);
    } else if (activeTab.id === 'financas') {
      main.innerHTML = pastBanner + renderFinancasTab();
      bindFinancasEvents(main);
    } else if (activeTab.id === 'diario') {
      main.innerHTML = pastBanner + renderDiarioTab();
      document.getElementById('saveDiaryBtn')?.addEventListener('click', () => {
        const title = document.getElementById('diaryTitleInput').value.trim();
        const text = document.getElementById('diaryTextArea').value;
        saveState({
          ...state,
          diary: {
            ...state.diary,
            [selectedDate]: { title, text }
          }
        });
        showToast('Página do diário salva!');
        renderMain();
      });
      main.querySelectorAll('[data-diary-date]').forEach(el => {
        el.addEventListener('click', () => setSelectedDate(el.dataset.diaryDate));
      });
    } else {
      main.innerHTML = pastBanner + renderTrackersTab(activeTab);
      bindTrackerEvents(main);
      if (activeTab.id === 'tab_alimentacao') {
        bindFoodJournalEvents(main);
      }
      document.getElementById('quickAddTrackerBtn')?.addEventListener('click', () => openTrackerFormModal(null));
      document.getElementById('editCurrentTabBtn')?.addEventListener('click', () => openTabFormModal(activeTab.id));
    }

    document.getElementById('backToTodayBannerBtn')?.addEventListener('click', () => {
      setSelectedDate(toDateStr(new Date()));
    });
  }

  function renderAll() {
    applyAppThemeColor(state.appThemeColor || '#7E57C2');
    updateTopDatePill();
    renderTabsBar();
    renderMain();
  }

  // Navegação global
  document.getElementById('brandHome').addEventListener('click', () => {
    activeTabId = 'inicio';
    renderAll();
  });

  document.getElementById('prevDayBtn').addEventListener('click', () => {
    setSelectedDate(addDays(selectedDate, -1));
  });

  document.getElementById('nextDayBtn').addEventListener('click', () => {
    setSelectedDate(addDays(selectedDate, 1));
  });

  function openDateWheelModal() {
    const [initY, initM, initD] = selectedDate.split('-').map(Number);
    let selDay = initD;
    let selMonth = initM;
    let selYear = initY;

    const monthsShort = ['jan.', 'fev.', 'mar.', 'abr.', 'mai.', 'jun.', 'jul.', 'ago.', 'set.', 'out.', 'nov.', 'dez.'];
    const currentYear = new Date().getFullYear();
    const years = [];
    for (let y = currentYear - 10; y <= currentYear + 10; y++) years.push(y);

    openModal(`
      <h3 class="card-title" style="margin-bottom:4px;">Definir data</h3>
      <p class="muted" style="font-size:0.84rem;margin-bottom:8px;">Role as colunas ou toque no dia, mês e ano desejados.</p>

      <div class="wheel-picker-wrap">
        <div class="wheel-highlight-bar"></div>
        <div class="wheel-col" id="wheelDayCol"></div>
        <div class="wheel-col" id="wheelMonthCol">
          ${monthsShort.map((m, i) => `<div class="wheel-item" data-val="${i + 1}">${m}</div>`).join('')}
        </div>
        <div class="wheel-col" id="wheelYearCol">
          ${years.map(y => `<div class="wheel-item" data-val="${y}">${y}</div>`).join('')}
        </div>
      </div>

      <div style="display:flex;justify-content:space-between;gap:8px;margin-top:14px;">
        <button type="button" class="btn btn-soft" id="wheelTodayBtn">Hoje</button>
        <div style="display:flex;gap:8px;">
          <button type="button" class="btn btn-soft" id="wheelCancelBtn">Cancelar</button>
          <button type="button" class="btn btn-primary" id="wheelConfirmBtn">Definir</button>
        </div>
      </div>
    `);

    const dayCol = document.getElementById('wheelDayCol');
    const monthCol = document.getElementById('wheelMonthCol');
    const yearCol = document.getElementById('wheelYearCol');

    function updateActiveVisual(col, val) {
      col.querySelectorAll('.wheel-item').forEach(el => {
        el.classList.toggle('active', Number(el.dataset.val) === val);
      });
    }

    function scrollToVal(col, val, smooth = true) {
      const target = col.querySelector(`.wheel-item[data-val="${val}"]`);
      if (target) {
        col.scrollTo({ top: target.offsetTop - 62, behavior: smooth ? 'smooth' : 'auto' });
        updateActiveVisual(col, val);
      }
    }

    function bindCol(col, onSelect) {
      let scrollTimer = null;
      col.querySelectorAll('.wheel-item').forEach(item => {
        item.addEventListener('click', () => {
          const val = Number(item.dataset.val);
          onSelect(val);
          scrollToVal(col, val, true);
        });
      });
      col.addEventListener('scroll', () => {
        clearTimeout(scrollTimer);
        scrollTimer = setTimeout(() => {
          const idx = Math.round(col.scrollTop / 44);
          const items = col.querySelectorAll('.wheel-item');
          const picked = items[Math.max(0, Math.min(items.length - 1, idx))];
          if (picked) {
            const val = Number(picked.dataset.val);
            onSelect(val);
            updateActiveVisual(col, val);
          }
        }, 70);
      });
    }

    function populateDays() {
      const maxDays = new Date(selYear, selMonth, 0).getDate();
      if (selDay > maxDays) selDay = maxDays;
      dayCol.innerHTML = Array.from({ length: maxDays }, (_, i) => {
        const d = i + 1;
        return `<div class="wheel-item" data-val="${d}">${String(d).padStart(2, '0')}</div>`;
      }).join('');
      bindCol(dayCol, (v) => { selDay = v; });
      scrollToVal(dayCol, selDay, false);
    }

    populateDays();
    bindCol(monthCol, (v) => { selMonth = v; populateDays(); });
    bindCol(yearCol, (v) => { selYear = v; populateDays(); });
    scrollToVal(monthCol, selMonth, false);
    scrollToVal(yearCol, selYear, false);

    document.getElementById('wheelTodayBtn').addEventListener('click', () => {
      closeModal();
      setSelectedDate(toDateStr(new Date()));
      showToast('Data ajustada para hoje.');
    });

    document.getElementById('wheelCancelBtn').addEventListener('click', closeModal);

    document.getElementById('wheelConfirmBtn').addEventListener('click', () => {
      const formatted = `${selYear}-${String(selMonth).padStart(2, '0')}-${String(selDay).padStart(2, '0')}`;
      closeModal();
      setSelectedDate(formatted);
    });
  }

  document.getElementById('currentDateBtn').addEventListener('click', openDateWheelModal);

  document.getElementById('openBackupModalBtn').addEventListener('click', openBackupAndReorderModal);

  // FAB +
  const fabMenu = document.getElementById('fabMenu');
  document.getElementById('fabMainBtn').addEventListener('click', (e) => {
    e.stopPropagation();
    fabMenu.classList.toggle('hidden');
  });

  document.addEventListener('click', () => {
    fabMenu.classList.add('hidden');
  });

  document.getElementById('fabCreateTrackerBtn').addEventListener('click', () => {
    fabMenu.classList.add('hidden');
    openTrackerFormModal(null);
  });

  document.getElementById('fabCreateTabBtn').addEventListener('click', () => {
    fabMenu.classList.add('hidden');
    openTabFormModal(null);
  });

  // Atualização em tempo real do cronômetro ativo
  setInterval(() => {
    document.querySelectorAll('[data-timer-tracker]').forEach(el => {
      const id = el.dataset.timerTracker;
      const log = getTrackerLog(id, selectedDate);
      if (log.timerRunningSince) {
        el.textContent = formatSeconds(getEffectiveTimerSec(log));
      }
    });
  }, 1000);

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./service-worker.js').catch(() => {});
    });
  }

  renderAll();
})();

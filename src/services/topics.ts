/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Topic {
  id: string;
  titleZh: string;
  titleDe: string;
  descriptionZh: string;
  contextPromptDe: string;
}

export const HV1_TOPICS: Topic[] = [
  {
    id: "hv1_library",
    titleZh: "图书馆自习位预约",
    titleDe: "Bibliothekssitzplatz buchen",
    descriptionZh: "关于新自习室预约系统、非自习区的占座问题以及工作席位管理的大学日常对话。",
    contextPromptDe: "Das Thema der Unterhaltung ist die Buchung von Bibliothekssitzplätzen, die Einführung eines neuen digitalen Reservierungssystems, das Problem der Platzreservierung ohne tatsächliche Nutzung und Vorschläge für eine fairere Platzverteilung auf dem Campus."
  },
  {
    id: "hv1_wg_house",
    titleZh: "寻找合租公寓 (WG)",
    titleDe: "WG-Zimmersuche und Wohnungskrise",
    descriptionZh: "两名学生讨论在大学城租房、寻找合租人（WG）以及合租规则和费用的对话。",
    contextPromptDe: "Das Thema ist die WG-Zimmersuche in einer überlaufenen Universitätsstadt. Die Studenten besprechen Mietkosten, Zimmerausstattung, Entfernungen zur Uni sowie Vereinbarungen für das Zusammenleben (wie Putzplan und Küchennutzung)."
  },
  {
    id: "hv1_mensa",
    titleZh: "大学食堂伙食质量与环保",
    titleDe: "Mensa-Essensqualität und Nachhaltigkeit",
    descriptionZh: "讨论食堂推出新型有机素食餐、价格变动及环保餐盒使用的对话。",
    contextPromptDe: "Es geht um die Essensqualität in der Universitätsmensa. Die Sprecher diskutieren die Einführung von mehr Bio- und veganen Gerichten, Preisänderungen für Studierende und die Nutzung von wiederverwendbaren Mehrweg-Behältern."
  },
  {
    id: "hv1_sport",
    titleZh: "高校体育中心课程注册",
    titleDe: "Hochschulsport-Anmeldung",
    descriptionZh: "学生在选择和注册大学体育中心课程（如水上运动或攀岩）时的选课纠结与注册程序讨论。",
    contextPromptDe: "Das Thema ist die Anmeldung zum Hochschulsport. Die Sprecher unterhalten sich über die extrem schnelle Ausbuchung beliebter Kurse (z.B. Klettern oder Rudern), Registrierungsfristen und die studentischen Ermäßigungen."
  },
  {
    id: "hv1_klima_asta",
    titleZh: "学生会气候环保周企划",
    titleDe: "AStA-Klimaschutzwoche",
    descriptionZh: "学生会组织校园环保周、闲置物品交换集市（Flohmarkt）及素食烹饪工坊的筹备讨论。",
    contextPromptDe: "Das Thema ist die Planung einer Nachhaltigkeitswoche durch den AStA (Allgemeiner Studierendenausschuss). Besprochen werden ein Campus-Flohmarkt für gebrauchte Lehrbücher, Vorträge über Müllvermeidung und vegane Koch-Workshops."
  },
  {
    id: "hv1_job_chair",
    titleZh: "申请教席学生助理 (HiWi)",
    titleDe: "Bewerbung als studentische Hilfskraft (HiWi)",
    descriptionZh: "讨论在研究所/教席申请学生助理助理职位、工作时间、薪资以及如何平衡学业的对话。",
    contextPromptDe: "Die Studenten unterhalten sich über eine offene Stelle als studentische Hilfskraft (HiWi) an einem Lehrstuhl. Diskutiert werden die Aufgaben (Literaturrecherche, Datenpflege), die wöchentliche Arbeitszeit, die Vergütung und die Vereinbarkeit von Job und Studium."
  },
  {
    id: "hv1_abroad",
    titleZh: "海外学期学分认定",
    titleDe: "Anerkennung von Auslandsleistungen",
    descriptionZh: "探讨在国外大学交换回国后遭遇考试局拒绝/重新认定学分的常见校园纠纷与应对。",
    contextPromptDe: "Es geht um die komplizierte Anerkennung von Prüfungsleistungen, die während eines Erasmus-Auslandssemesters erbracht wurden. Die Studenten besprechen das Treffen mit dem Prüfungsamt und die erforderlichen Modulbeschreibungen."
  },
  {
    id: "hv1_semesterticket",
    titleZh: "学期交通票退款申诉",
    titleDe: "Semesterticket-Rückerstattung",
    descriptionZh: "针对休学、实习或由于就近搬迁而产生的学期公交票退款条件和所需证明文件的讨论。",
    contextPromptDe: "Thema ist der Antrag auf Rückerstattung des Beitrags für das Semesterticket. Die Sprecher klären die Bedingungen für eine Rückerstattung (z.B. Urlaubssemester, Praktikum außerhalb des Tarifgebiets) und notwendige Fristen."
  },
  {
    id: "hv1_presentation",
    titleZh: "期末学术汇报小组合干",
    titleDe: "Präsentationsvorbereitung im Team",
    descriptionZh: "两名同学分配学术展示（Referat）任务、分工和设计PPT，以及在图书馆预订小组讨论室的过程。",
    contextPromptDe: "Zwei Studierende planen ein gemeinsames Referat für ein Seminar. Sie besprechen die Aufgabenverteilung, das Foliendesign, das Einhalten der Zeitvorgabe und buchen dafür einen Gruppenarbeitsraum in der Zentralbibliothek."
  },
  {
    id: "hv1_master_admission",
    titleZh: "硕士项目申请与语言证明",
    titleDe: "Bewerbung für den Masterstudiengang",
    descriptionZh: "商讨特定英语或德语授课硕士学位的成绩绩点要求、外语证书以及动机信写法的对话。",
    contextPromptDe: "Das Thema ist die Bewerbung für ein Masterstudium. Diskutiert werden Zulassungsvoraussetzungen wie der Notenschnitt (NC), der rechtzeitige Nachweis von Sprachzertifikaten (wie TestDaF oder IELTS) und das Verfassen eines Motivationsschreibens."
  },
  {
    id: "hv1_orientation",
    titleZh: "新生辅导周与校园融入",
    titleDe: "Orientierungswoche für Erstsemester",
    descriptionZh: "两名高年级学生讨论如何带领新生组织校园导览、酒吧巡游以及帮助其融入大学生活的规划。",
    contextPromptDe: "Es geht um die Vorbereitung der Orientierungswoche (O-Woche) für Studienanfänger. Diskutiert werden Campus-Rallyes, Einführungsveranstaltungen, das Kennenlernen von studentischen Tutoren und Hilfen beim Erstellen des ersten Stundenplans."
  },
  {
    id: "hv1_medical_leave",
    titleZh: "因病取消期末考试申请",
    titleDe: "Prüfungsabmeldung im Krankheitsfall",
    descriptionZh: "讨论因突发疾病需要向考试局递交医生假条（Attest）、递交时限及补考安排的对话。",
    contextPromptDe: "Die Sprecher besprechen das Vorgehen bei einer krankheitsbedingten Prüfungsabmeldung. Erläutert werden das Ausfüllen des Antrags, das Einreichen des ärztlichen Attests beim Prüfungsamt innerhalb von drei Werktagen und spätere Nachholtermine."
  },
  {
    id: "hv1_lost_card",
    titleZh: "学生证遗失与电子卡换新",
    titleDe: "Verlust des Studierendenausweises",
    descriptionZh: "学生丢失集借书、乘车和饭卡功能于一体的学生证后，前往学生秘书处挂失和申请新卡的对话。",
    contextPromptDe: "Ein Student hat seinen multifunktionalen Studierendenausweis verloren. Besprochen werden Sperrung der Karte (Mensa-Guthaben, Bibliothekskonto), die Gebühr für den Ersatz und die Ausstellung eines vorläufigen Semestertickets."
  },
  {
    id: "hv1_language_placement",
    titleZh: "语言班分级与备考建议",
    titleDe: "Sprachkurs-Niveaueinstufung und TestDaF-Tipps",
    descriptionZh: "学生讨论是否应该选择高难度的德福备考冲刺班（TestDaF-Crashkurs）还是普通C1语言课程的选课辅导。",
    contextPromptDe: "Zwei Studierende unterhalten sich über die Wahl des passenden Deutschkurses. Zur Debatte steht die Belegung eines intensiven TestDaF-Vorbereitungskurses anstelle eines allgemeinen C1-Kurses, basierend auf den Ergebnissen des Einstufungstests."
  },
  {
    id: "hv1_academic_writing",
    titleZh: "学期论文写作与学术规范咨询",
    titleDe: "Schreibberatung für wissenschaftliche Arbeiten",
    descriptionZh: "前往大学写作中心（Schreibzentrum）咨询如何开题、建构学术论文框架以及防范涉嫌抄袭的规则对话。",
    contextPromptDe: "Das Thema ist die Beratung im akademischen Schreibzentrum. Ein Student holt Ratschläge zur Strukturierung einer Hausarbeit, Formulierung der Fragestellung und den strengen Zitierregeln zur Vermeidung von Plagiaten ein."
  }
];

export const HV2_TOPICS: Topic[] = [
  {
    id: "hv2_microplastic",
    titleZh: "内陆水源中的微塑料研究",
    titleDe: "Mikroplastikbelastung in Binnengewässern",
    descriptionZh: "与水产及水文学家探讨微塑料在河流生态系统的堆积、当前过滤阻截工艺以及环保政策缺陷的采访。",
    contextPromptDe: "Interview mit einem Limnologen über die Akkumulation von Mikroplastik in Flüssen und Seen. Besprochen werden Nachweismethoden, Auswirkungen auf die aquatische Nahrungskette, technologische Lösungen für Kläranlagen und regulatorische Defizite."
  },
  {
    id: "hv2_ai_learning",
    titleZh: "AI在语言学习及语言认知中的地位",
    titleDe: "Künstliche Intelligenz und kognitiver Spracherwerb",
    descriptionZh: "采访认知语言专家，解析AI翻译对传统外语学习动力学、第二语言习得思维和教学方法的革新和挑战。",
    contextPromptDe: "Ein Interview mit einer Kognitionslinguistin über den Einfluss von KI-Übersetzungstools und KI-Modulen auf den menschlichen Fremdsprachenerwerb. Untersucht werden lerntheoretische Vor- und Nachteile sowie die zukünftige Rolle von Lehrkräften."
  },
  {
    id: "hv2_homeoffice_urban",
    titleZh: "居家办公对未来都市空间的影响",
    titleDe: "Homeoffice-Trend und urbane Umstrukturierung",
    descriptionZh: "与城市社会学家畅谈远程工作常态化如何重塑办公楼需求、周边经济繁荣度以及卫星城镇的兴起。",
    contextPromptDe: "Interview mit einer Stadtsoziologin über die langfristigen städtebaulichen Effekte des Homeoffice-Trends. Themen sind der Rückgang von Büroflächenbedarf in Innenstädten, die Dezentralisierung hin zu Vororten und die Entstehung neuer Stadtteilzentren."
  },
  {
    id: "hv2_green_roofs",
    titleZh: "极端气候背景下的现代都市屋顶绿化",
    titleDe: "Dachbegrünung im Kontext des Klimawandels",
    descriptionZh: "园艺及景观建筑专家剖析重力绿化对吸收碳排放、阻隔热岛效应、防洪蓄水等多维生态效能的作用原理。",
    contextPromptDe: "Interview mit einem Experten für Bauökologie über die Potenziale der Dachbegrünung. Erklärt werden die Kühlleistung gegen urbane Hitzeinseln, die Regenwasserrückhaltung zur Entlastung der Kanalisation bei Starkregen und baustatische Herausforderungen."
  },
  {
    id: "hv2_bilingual",
    titleZh: "婴幼儿双语能力的早期习得机制",
    titleDe: "Bilingualität und neuronale Entwicklung bei Kindern",
    descriptionZh: "与大脑神经学家探讨双语言双语环境下长大的儿童，脑部功能区如何优化划分、信息检索时的激活模式及认知优势。",
    contextPromptDe: "Interview mit einer Neurolinguistin über die zweisprachige Erziehung bei Säuglingen und Kleinkindern. Diskutiert werden die neuronale Verarbeitung von zwei Muttersprachen im Gehirn, angebliche Verzögerungen beim Sprechbeginn und messbare kognitive Flexibilitätsvorteile."
  },
  {
    id: "hv2_meat_alt",
    titleZh: "食品化学：人造假肉的改良与环保核算",
    titleDe: "Fleischalternativen in der Lebensmittelchemie",
    descriptionZh: "采访食品工业研究员，分析植物基和细胞基假肉的营养流失、口感复刻瓶颈、添加剂限制与温室气体减排测算。",
    contextPromptDe: "Interview mit einem Lebensmittelchemiker über technologische Durchbrüche bei Fleischersatzprodukten. Besprochen werden Proteinextraktion aus Pflanzen, Geschmacksmodifikation, der rechtliche Status von In-vitro-Fleisch und der tatsächliche ökologische Fußabdruck."
  },
  {
    id: "hv2_geothermie",
    titleZh: "浅层及深层地热能的高效城市供暖方案",
    titleDe: "Potenziale der Geothermie in der Fernwärme",
    descriptionZh: "城市能源规划专家拆解地热泵工作机理、深层钻孔的地形安全性风险、热敏衰减寿命以及管道输送损耗核算。",
    contextPromptDe: "Interview mit einem Experten für erneuerbare Energiesysteme über Geothermie in städtischen Fernwärmenetzen. Es geht um den Unterschied zwischen oberflächennaher und tiefer Geothermie, geologische Risiken beim Bohren, Investitionskosten und die CO2-Einsparung."
  },
  {
    id: "hv2_dialects_internet",
    titleZh: "互联网媒体引发的地方方言复苏",
    titleDe: "Renaissance der Dialekte im digitalen Zeitalter",
    descriptionZh: "社会语言学者研究Z世代利用短视频及社交媒体将地方方言作为独特地域化文化标志传播的现象与反思。",
    contextPromptDe: "Interview mit einer Soziolinguistin über ein überraschendes Phänomen: Die wachsende Beliebtheit regionaler Dialekte (Mundarten) in den sozialen Medien bei Jugendlichen. Erörtert werden Identitätsstiftung, Sprachcodemischung (Code-Switching) und der Erhalt bedrohter Sprachvarianten."
  },
  {
    id: "hv2_drones_rural",
    titleZh: "偏远山区和农村的自动快递无人机建设",
    titleDe: "Autonome Lieferdrohnen für ländliche Gebiete",
    descriptionZh: "采访智能物流专家，研讨无人机的载重极限、大风防坠落技术、航线禁飞许可法案以及对改善山区偏僻医疗的成效。",
    contextPromptDe: "Interview mit einem Logistiker über autonome Zustellsysteme. Im Detail werden Drohnenprojekte zur medizinischen Versorgung abgelegener Regionen beleuchtet. Diskutiert werden Reichweitenprobleme, Hinderniserkennung, Windbeständigkeit und luftverkehrsrechtliche Zulassungen."
  },
  {
    id: "hv2_sport_sleep",
    titleZh: "运动医学：睡眠和生物钟对突破体能屏障的贡献",
    titleDe: "Schlafphysiologie und sportliche Leistungsfähigkeit",
    descriptionZh: "探讨深度睡眠、褪黑素分泌特征、晚间屏幕蓝光辐射危害与专业运动员体能恢复和肌肉合成的医学联系。",
    contextPromptDe: "Interview mit einer Sportmedizinerin über den Einfluss von Schlaf Mustern und zirkadianem Rhythmus auf die sportliche Regeneration. Erläutert werden Tiefschlafphasen für die Hormonausschüttung, Leistungsminderungen bei Schlafmangel und Strategien zur Schlafoptimierung."
  },
  {
    id: "hv2_nudge_bio",
    titleZh: "行为经济学：人们选购高价有机食品背后的秘密",
    titleDe: "Verhaltensökonomie und der Kauf von Bioprodukten",
    descriptionZh: "与市场心理学家深挖价格阻碍与购买意愿的认知冲突、助推（Nudge）广告对消费者购买习惯的纠正。",
    contextPromptDe: "Interview mit einem Verhaltensökonomen über den sogenannten 'Green Gap' – den Widerspruch zwischen umweltfreundlicher Einstellung und tatsächlichem Konsumverhalten. Thema sind Konsumpsychologie, Nudging-Verfahren im Supermarkt und die soziale Symbolik von Bio-Labeln."
  },
  {
    id: "hv2_sustainable_wood",
    titleZh: "土木工程：可循环新型木质层积复合材的安全性能",
    titleDe: "Nachhaltiges Bauen mit Holz-Verbundbaustoffen",
    descriptionZh: "结构工程学者阐述层积材在轻量化高层建筑的刚度、抗燃烧负碳评估（Carbon Capture）以及建筑拆除时的高复用率。",
    contextPromptDe: "Interview mit einer Bauingenieurin über technisierte Holzbauteile (wie Brettschichtholz) für mehrstöckige Stadthäuser. Diskutiert werden die Brandsicherheit, die hervorragende CO2-Speicherbilanz gegenüber Beton/Stahl und Konzepte für das spätere Recycling der Gebäude."
  },
  {
    id: "hv2_sea_migration",
    titleZh: "全球海水增温驱使北海洄游类鱼群栖息地被迫迁移",
    titleDe: "Verschiebung mariner Habitate in der Nordsee",
    descriptionZh: "采访生态海洋学专家，研究海水温度攀升对渔业生态链断裂、冷水鱼种向高纬海洋外逃与外来入侵种捕食压迫的连锁反应。",
    contextPromptDe: "Interview mit einem Meeresbiologen über die geographische Verschiebung von Fischpopulationen in der Nordsee infolge des Klimawandels. Besprochen werden das Abwandern von Kaltwasserfischen (z.B. Kabeljau) nach Norden, das Einwandern subtropischer Fische und marine Schutzzonen."
  },
  {
    id: "hv2_cohousing",
    titleZh: "多代异质共享社区作为未来宜居住宅的模式探索",
    titleDe: "Mehrgenerationenhäuser im demografischen Wandel",
    descriptionZh: "社会学政策顾问探究多代同栋建筑设计如何化解老年孤独、互助托育日常需求与建筑公共租金补贴发放机制。",
    contextPromptDe: "Interview mit einer Sozialplanerin über gemeinschaftliches Wohnen im Mehrgenerationenhaus. Themen sind die soziale Teilhabe von Senioren, gegenseitige Kinderbetreuung im Alltag, architektonische Barrierefreiheit und kommunale Förderprogramme für soziale Wohnmodelle."
  },
  {
    id: "hv2_digital_detox",
    titleZh: "解禁通知焦虑：数字化排毒的心理学实验研究",
    titleDe: "Psychologische Effekte des Digital Detox",
    descriptionZh: "与压力学者辩论智能手机屏幕成瘾导致的皮质醇分泌飙升、控制间断不接触网络实验对人类专注力提振的机制。",
    contextPromptDe: "Interview mit einer Medienpsychologin über Entzugsexperimente von digitalen Geräten. Diskutiert werden der Rückgang von Stresshormonen (Cortisol) während einer Smartphone-Auszeit, die Reduzierung von Phubbing-Verhalten und der dauerhafte Gewinn an Aufmerksamkeitsfokus."
  }
];

export const HV3_TOPICS: Topic[] = [
  {
    id: "hv3_permafrost",
    titleZh: "北极变暖对解冻永冻土地带温室气体释放的持续反馈",
    titleDe: "Klimarückkopplung durch das Auftauen der Permafrostböden",
    descriptionZh: "探讨北极冻土圈温室气体（甲烷、二氧化碳）的突发释放，古老微生物死灰复燃，引起地球系统正反馈升温机制的学术讲座。",
    contextPromptDe: "Wissenschaftlicher Vortrag eines Geowissenschaftlers über terrestrische Rückkopplungseffekte. Es geht um das Auftauen arktischer Permafrostböden, den mikrobiellen Abbau organischer Substanz, die darauffolgende Freisetzung von Methan und CO2 und die daraus resultierende globale Erderwärmungsbeschleunigung."
  },
  {
    id: "hv3_bioplastic",
    titleZh: "基于PLA和PHA的可生物降解聚合物发酵反应与化学降解限度",
    titleDe: "Biosynthese und biologische Abbaubarkeit von PLA und PHA",
    descriptionZh: "高分子科技教授讲解利用细菌发酵合成聚乳酸（PLA）与聚羟基脂肪酸酯（PHA）的生产原料、链构造以及在普通堆肥环境或海水深处的难解降解机理。",
    contextPromptDe: "Akademischer Vortrag über grüne Polymerchemie. Der Sprecher erklärt die bakterielle Biosynthese von Polylactid (PLA) und Polyhydroxyalkanoaten (PHA) aus Biomasse, deren Molekülstruktur, die industriellen Produktionsverfahren und die oft überschätzten Abbaugeschwindigkeiten im Freiland und Ozean."
  },
  {
    id: "hv3_brain_plasticity",
    titleZh: "脑科学：脑部神经网络连接对中晚年高级认知训练的突触响应性",
    titleDe: "Neuronale Plastizität und kognitive Reserve im Alter",
    descriptionZh: "医学教授剖析突触修剪、新神经元生成的持续性以及终身复杂认知对延缓痴呆症和构筑认知缓冲库的大脑结构变化。",
    contextPromptDe: "Medizinische Vorlesung über Neurowissenschaften. Erklärt wird, wie das alternde Gehirn durch neue Synapsenbildung strukturell lernen kann (Synaptogenese). Diskutiert werden das Konzept der kognitiven Reserve, die Stimulation durch geistig fordernde Tätigkeiten und Therapien bei neurodegenerativen Erkrankungen."
  },
  {
    id: "hv3_quantum_encryption",
    titleZh: "应用物理学：依托BB84通信协议实现的广域量子保密分发架构",
    titleDe: "Quantenkryptographie und das BB84-Protokoll",
    descriptionZh: "量子力学研究员专题学术演讲，演示光子偏振态叠加、不可克隆定理对主动拦截侧听者的防御反应。",
    contextPromptDe: "Physik-Vorlesung über Quanten-Informationsübertragung. Der Sprecher erläutert das Prinzip des Quantenschlüsselaustauschs (QKD) am Beispiel des BB84-Protokolls. Erklärt werden die quantenmechanische Verschränkung, das No-Cloning-Theorem und die Erkennung von Abhörmaßnahmen."
  },
  {
    id: "hv3_laser_lidar",
    titleZh: "机载雷达扫测（LiDAR）技术在隐蔽微地貌考古学中的测量应用",
    titleDe: "Einsatz von LiDAR-Technologien in der Landschaftsarchäologie",
    descriptionZh: "学术讨论高密度近红外激光穿透茂密雨林林冠、进行裸土地形网格化建模以发现湮没的美洲古代城市设施的科学讲座。",
    contextPromptDe: "Archäologischer Fachvortrag über zerstörungsfreie Erforschungsmethoden mittels Airborne Laser Scanning (LiDAR). Der Sprecher veranschaulicht das Senden von Laserpulsen durch das Kronendach von Wäldern zur präzisen digitalen Reliefmodellierung, wodurch Siedlungen, Straßensysteme und Kanäle entdeckt werden."
  },
  {
    id: "hv3_enceladus_life",
    titleZh: "土卫二（Enceladus）冰下裂隙喷羽流所展现的非阳光能量生命模型",
    titleDe: "Astrobiologie auf Enceladus und hydrothermale Ökosysteme",
    descriptionZh: "天体物理历史报告，透视卡西尼号飞船采得喷射水柱中的氢气、有机大分子痕迹对地幔深海热液喷口孕育生命假说的佐证。",
    contextPromptDe: "Astrobiologischer Vortrag über extraterrestrische Lebensräume. Basierend auf Daten der Raumsonden werden die Wasserfontänen auf dem Saturnmond Enceladus analysiert. Die Zusammensetzung aus organischen Verbindungen, Salzen und molekularem Wasserstoff deutet auf aktive hydrothermale Schlote am Grund des Ozeans hin."
  },
  {
    id: "hv3_kepler_navigation",
    titleZh: "开普勒天体偏心率运动模型对中世纪大航海航向精算的历史性校正",
    titleDe: "Johannes Keplers Planetenmodelle und die maritime Navigation",
    descriptionZh: "科学史报告，解读天体轨迹周期偏差矫正对海洋经纬度定位方法、海图重划和精密罗盘观测的技术指引。",
    contextPromptDe: "Vorlesung zur Epoche der wissenschaftlichen Revolution. Analysiert wird der Einfluss von Keplers astronomischen Gesetzen der Planetenbahnen (Umlaufzeiten und Exzentrizität) auf die astronomische Navigation auf See, die Kartierung von Kolonialrouten und die Entwicklung von Beobachtungstabellen."
  },
  {
    id: "hv3_wood_wide_web",
    titleZh: "植物生态：菌根真菌网络（Wood Wide Web）内的信号流动和互惠干涉",
    titleDe: "Mykorrhiza-Netzwerke und Signalübertragung in Wäldern",
    descriptionZh: "林木学前沿研究展示：森林中的树木如何借助错综复杂的地下真菌丝网络彼此配送碳水、释放干旱求救报警素的原理。",
    contextPromptDe: "Biologie-Vorlesung über Waldökologie. Behandelt wird das 'Wood Wide Web' – die symbiotische Lebensgemeinschaft zwischen Fichten/Buchen und Mykorrhizapilzen. Erklärt wird, wie dieser unterirdische Fadenpilz-Verzug dem Nährstoffaustausch, der Abwehrstoffaktivierung und akuten Warnsignalen bei Schädlingen dient."
  },
  {
    id: "hv3_graphene",
    titleZh: "凝聚态物理：多层及单层石墨烯超高电子迁徙性质在极速锂电池电极的应用展望",
    titleDe: "Synthese und Rolle von Graphen in der Energiespeicherung",
    descriptionZh: "材料工程讲座，阐释二维蜂窝状点阵碳材料对阻断枝晶生成、提高极速充电负荷倍率上限和循环衰减性能的科学机能。",
    contextPromptDe: "Materialwissenschaftlicher Vortrag über innovative Kohlenstoff-Nanoröhren und Graphen-Elektroden. Der Referent beschreibt die zweidimensionale Wabenstruktur von Graphen, die extrem hohe elektrische Leitfähigkeit, Barrieren gegen Lithium-Dendritenwachstum und mechanische Belastbarkeit beim Laden."
  },
  {
    id: "hv3_crispr_ethics",
    titleZh: "生物工程：基因指靶切割工具CRISPR-Cas9针对宿主基因组的安全性边界",
    titleDe: "Gentechnologische Grenzen und Ethik von CRISPR-Cas9",
    descriptionZh: "介绍双RNA向导引双链DNA突变切口、脱靶突变（Off-Target Mutations）的纠错瓶颈及国际法规红线研讨的德语讲座。",
    contextPromptDe: "Bioethischer Vortrag über die Genschere CRISPR-Cas9. Der Sprecher erläutert das molekularbiologische Funktionsprinzip (Homing durch sgRNA und Doppelstrangbruch von Cas9-Nukleasen), Risiken ungezielter Schnitte (Off-Target-Effekte), landwirtschaftliche Züchtungserfolge und ethische Restriktionen."
  },
  {
    id: "hv3_pension_demography",
    titleZh: "人口老年化、劳动生产率曲线变动与地方社会养老金的维持潜力评估",
    titleDe: "Demografische Tragfähigkeit öffentlicher Umlagesysteme",
    descriptionZh: "宏观人口学教授专题研究：当抚养比和期望寿命发生剪刀差，国家如何利用变相延长退休年龄、产业资本补充和税收重组保障养老储备。",
    contextPromptDe: "Wirtschafts- und bevölkerungsstatistischer Vortrag. Es geht um den demografischen Wandel, die Verschiebung des Altenquotienten, den Einfluss der Automatisierung auf die Produktivitätsrate sowie finanzwirtschaftliche Reformmodelle der gesetzlichen Rentenversicherung (Anpassung des Eintrittsalters)."
  },
  {
    id: "hv3_prosthetic_neuro",
    titleZh: "生物医学：通过外周神经界面建立的双向肌电信号传导运动肢体假体",
    titleDe: "Biomechatronik und neuronale Schnittstellen bei Prothesen",
    descriptionZh: "解释残端骨骼整合假骨、电极阵阅读大脑运动意向，并提供指尖压阻传感反馈回中枢神经的假肢动力学演讲。",
    contextPromptDe: "Vortrag in der Medizintechnik über biomechatronische Hand- und Beinprothesen. Der Referent erklärt die Ankoppelung an periphere Nervenstränge (Myoelektrik), das Auswerten kortikaler Bewegungsimpulse mittels Machine-Learning-Algorithmen und die künstliche Hautreizungs-Rückkopplung."
  },
  {
    id: "hv3_ccs_geology",
    titleZh: "地质工程：深地层二氧化碳超临界态矿物固结（CCS）的稳定性分析",
    titleDe: "Geologische Fundamente der CO2-Abscheidung und -Speicherung (CCS)",
    descriptionZh: "能源化工教授讲授高压注入深地盐水层或废弃油气井、生成不溶碳酸盐固体矿化捕集的泄漏封防和地层应力诱发微震估算。",
    contextPromptDe: "Geowissenschaftliche Vorlesung über CCS-Verfahren (Carbon Capture and Storage). Erläutert werden das Verdichten von CO2 in überkritischen Zustand, das Einpressen in tiefen Basaltformationen oder salinen Aquiferen, die geochemische Mineralisierung zu stabilen Karbonaten und Integritätsmessungen gegen Leckagen."
  },
  {
    id: "hv3_hydrothermal_vents",
    titleZh: "海洋动力学：深海热液对流循环与黑烟囱极端无氧生态链的化能合成底板",
    titleDe: "Thermohaline Strömungen und Chemosynthese an hydrothermalen Quellen",
    descriptionZh: "地球化学教授详述冰冷海水下沉洋壳受岩浆加热、上涌喷射出硫化物富集流体，通过化能合成自养型细菌建立起免阳光生态圈的学术探秘。",
    contextPromptDe: "Ozeanografischer Vortrag über die Geochemie von Hydrothermalquellen (Black Smoker). Es wird dargelegt, wie kaltes Meerwasser tief in die ozeanische Kruste einsickert, durch Magma erhitzt und mit Mineralien gesättigt wird, und wie an den Ausströmungsstellen chemoautotrophe Bakterien Schwefelverbindungen verstoffwechseln."
  },
  {
    id: "hv3_bilingual_acquisition",
    titleZh: "实验语言认知：双语环境下出生婴儿的音素边界与听音区脑神经谱学差异",
    titleDe: "Phonem-Differenzierung und Hirnasymmetrie bei bilingualen Säuglingen",
    descriptionZh: "认知语言学实验报告，追踪婴幼儿如何对外界语流作词间断边界提取，双语婴儿在脑部双额颞叶电信号检测中的高级可控转换抑制测试。",
    contextPromptDe: "Linguistischer Experimentalvortrag über die Sprachentwicklung. Der Sprecher präsentiert EEG- und fMRT-Messungen bei Säuglingen, die zweisprachig aufwachsen. Erklärt wird der Prozess des Lautschwellen-Filterings (Phonembegrenzung), das Segmentieren kontinuierlicher Rede und neuronale Aktivitäten bei Code-Wechseln."
  }
];

export function getRandomTopic(partId: 1 | 2 | 3, recentlyUsedIds: string[] = []): Topic {
  const allTopics = partId === 1 ? HV1_TOPICS : partId === 2 ? HV2_TOPICS : HV3_TOPICS;
  // Try to find topics that are not recently used
  const availableTopics = allTopics.filter(t => !recentlyUsedIds.includes(t.id));
  const pool = availableTopics.length > 0 ? availableTopics : allTopics;
  const randomIndex = Math.floor(Math.random() * pool.length);
  return pool[randomIndex];
}

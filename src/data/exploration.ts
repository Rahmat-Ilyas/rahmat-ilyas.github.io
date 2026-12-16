import type { Locale } from '@/lib/i18n';

export type ExplorationStatus =
  | 'Exploring'
  | 'Experimenting'
  | 'Currently Learning'
  | 'Aspiring';

export interface ExplorationSubdimension {
  title: string;
  focus: string[];
}

export interface ExplorationTopic {
  slug: string;
  corridor: 'technology' | 'cross-disciplinary';
  title: string;
  status: ExplorationStatus;
  summary: string;
  direction: string;
  areas: string[];
  subdimensions?: ExplorationSubdimension[];
  authenticityBoundary: string;
}

const explorationTopicsEn: ExplorationTopic[] = [
  {
    slug: 'ai-and-intelligent-systems',
    corridor: 'technology',
    title: 'Artificial Intelligence & Intelligent Systems',
    status: 'Exploring',
    summary:
      'Studying how AI-assisted development and AI-powered workflows can augment software engineering, information systems, and practical problem solving.',
    direction:
      'Exploring how AI integrates with structured systems and real workflows rather than treating AI as standalone novelty.',
    areas: [
      'Artificial Intelligence',
      'AI-assisted development',
      'AI-powered applications',
      'Intelligent systems',
      'Automation of repetitive processes',
      'AI applications in real-world problem solving',
    ],
    authenticityBoundary:
      'Active area of study and practical exploration; not claimed as specialized AI/ML research expertise.',
  },
  {
    slug: 'automation-and-system-integration',
    corridor: 'technology',
    title: 'Automation & System Integration',
    status: 'Experimenting',
    summary:
      'Connecting disparate applications, automating data pipelines, and reducing manual operational friction through workflow orchestration.',
    direction:
      'Investigating workflow automation tools such as n8n alongside custom APIs to build reliable connected systems.',
    areas: [
      'Workflow automation',
      'Tools such as n8n',
      'Process optimization',
      'Application integration',
      'Automated data processing',
      'Connected systems and services',
    ],
    authenticityBoundary:
      'Ongoing experimentation building on established RESTful API integration experience.',
  },
  {
    slug: 'infrastructure-and-networking',
    corridor: 'technology',
    title: 'Infrastructure & Networking',
    status: 'Currently Learning',
    summary:
      'Understanding the physical and virtual environments where software actually runs—from Linux servers and cloud deployments to wireless links.',
    direction:
      'Deepening practical competence in server administration, infrastructure monitoring, and point-to-point wireless connectivity.',
    areas: [
      'Linux server environments',
      'Cloud infrastructure',
      'Server deployment and management',
      'Point-to-point wireless networking',
      'Infrastructure monitoring',
      'Practical network configuration',
    ],
    authenticityBoundary:
      'Hands-on learning and practical operational exploration rather than dedicated network engineering certification.',
  },
  {
    slug: 'hardware-and-iot',
    corridor: 'technology',
    title: 'Hardware & Internet of Things',
    status: 'Experimenting',
    summary:
      'Bridging software systems with physical sensors, microcontrollers, and telemetry pipelines for environmental observation.',
    direction:
      'Learning how ESP32 microcontrollers, sensor calibration, and data acquisition behave under real-world field constraints.',
    areas: [
      'ESP32 and microcontrollers',
      'Sensors and monitoring systems',
      'Telemetry & data acquisition',
      'Hardware-software integration',
      'Environmental monitoring',
    ],
    authenticityBoundary:
      'Exploratory hardware-software prototyping; distinct from production software engineering track record.',
  },
  {
    slug: 'data-and-intelligent-applications',
    corridor: 'technology',
    title: 'Data & Intelligent Applications',
    status: 'Exploring',
    summary:
      'Moving from transactional record-keeping toward decision-support systems, analytics, and clearer data visualization.',
    direction:
      'Exploring how operational data collected in information systems can inform better decisions.',
    areas: [
      'Data-driven systems',
      'Data analytics',
      'Decision-support systems',
      'Data visualization',
      'Predictive and intelligent applications',
    ],
    authenticityBoundary:
      'Conceptual and applied exploration building on transactional database design experience.',
  },
  {
    slug: 'agriculture-and-agribusiness',
    corridor: 'cross-disciplinary',
    title: 'Agriculture & Agribusiness Systems',
    status: 'Exploring',
    summary:
      'Studying agriculture not only as a target for sensors or smart farming apps, but as a complete real-world industry and economic system—from upstream cultivation and post-harvest handling to market access and sustainable business models.',
    direction:
      'Understanding how operational realities, value chains, rural economic potential, and enabling technologies interact to create durable agricultural enterprises.',
    areas: [
      'Agricultural Production',
      'Agricultural Value Chain',
      'Agricultural Business Models',
      'Agricultural Development',
      'Agricultural Technology (Enabler)',
    ],
    subdimensions: [
      {
        title: '1. Agricultural Production',
        focus: [
          'Cultivation and farm management realities',
          'Upstream agricultural activities & operational efficiency',
          'Understanding practical challenges faced by farmers',
          'Organic agriculture practices & productivity factors',
        ],
      },
      {
        title: '2. Agricultural Value Chain',
        focus: [
          'Agricultural supply chains & post-harvest handling',
          'Processing and value addition',
          'Distribution & market access',
          'Relationships between farmers, suppliers, distributors, and consumers',
        ],
      },
      {
        title: '3. Agricultural Business Models',
        focus: [
          'Farm-based business models & agribusiness operations',
          'Economic feasibility & market opportunities',
          'Sustainable agricultural enterprises',
          'Connecting agricultural production with downstream markets',
        ],
      },
      {
        title: '4. Agricultural Development',
        focus: [
          'Agricultural ecosystems & rural economic development',
          'Local agricultural potential & agricultural entrepreneurship',
          'Practical innovation in traditional industries',
          'Technology positioned as an enabler rather than the sole focus',
        ],
      },
      {
        title: '5. Agricultural Technology (Connected Enabler)',
        focus: [
          'Smart farming & precision agriculture',
          'Agricultural IoT, soil & plant environmental monitoring',
          'Agricultural data systems & digital platforms',
        ],
      },
    ],
    authenticityBoundary:
      'Important long-term area of study, observation, and future interest—NOT an established claim of agricultural or farming expertise.',
  },
  {
    slug: 'entrepreneurship-and-independent-building',
    corridor: 'cross-disciplinary',
    title: 'Entrepreneurship & Independent Building',
    status: 'Aspiring',
    summary:
      'Exploring the broader process of turning ideas into practical initiatives, products, services, and sustainable real-world business operations—beyond software alone.',
    direction:
      'Developing the capability to identify real-world problems, evaluate market opportunities, connect operational realities with strategy, and build long-term economic independence.',
    areas: [
      'Identifying real-world problems and opportunities',
      'Business model development & market evaluation',
      'Connecting operational processes with business strategy',
      'Product and service development (digital & physical)',
      'Resource management & sustainable operations',
      'Local economic development & independent building',
    ],
    authenticityBoundary:
      'Ongoing personal direction and learning journey—not a claim of established business or financial success.',
  },
  {
    slug: 'learning-and-knowledge-communication',
    corridor: 'cross-disciplinary',
    title: 'Learning, Intellectual Development & Knowledge Communication',
    status: 'Currently Learning',
    summary:
      'Treating learning as an active discipline: understanding unfamiliar topics deeply, organizing knowledge clearly, and communicating ideas effectively in writing and speaking.',
    direction:
      'Developing structured learning methodologies, cross-disciplinary synthesis, clear explanations of complex topics, and confident spontaneous communication.',
    areas: [
      'Self-directed learning & research gathering',
      'Knowledge organization & conceptual structuring',
      'Explaining complex technical & non-technical ideas clearly',
      'Summarizing concepts & building idea frameworks',
      'Public speaking & spontaneous Q&A communication',
    ],
    authenticityBoundary:
      'Active self-development focus—not presented as professional teaching, academic research, or public-speaking credentials.',
  },
  {
    slug: 'technology-economy-and-society',
    corridor: 'cross-disciplinary',
    title: 'Technology, Economy & Broader Intellectual Inquiry',
    status: 'Exploring',
    summary:
      'Observing how technology interacts with traditional industries, local economies, human behavior, and everyday decision-making.',
    direction:
      'Building broader contextual awareness across economics, financial systems, productivity, and practical social impact.',
    areas: [
      'Technology for social impact & accessibility',
      'Digital transformation in rural & traditional contexts',
      'Economics, investment & financial systems',
      'Decision-making & human behavior',
      'Technology trends & everyday problem solving',
    ],
    authenticityBoundary:
      'Intellectual curiosity and personal observation—not professional qualification in economics or finance.',
  },
];

const explorationTopicsId: ExplorationTopic[] = [
  {
    slug: 'ai-and-intelligent-systems',
    corridor: 'technology',
    title: 'Kecerdasan Buatan & Sistem Cerdas',
    status: 'Exploring',
    summary:
      'Mempelajari bagaimana pengembangan berbantuan AI dan alur kerja cerdas dapat memperkuat rekayasa perangkat lunak, sistem informasi, dan penyelesaian masalah nyata.',
    direction:
      'Mengeksplorasi integrasi AI ke dalam sistem terstruktur dan alur kerja praktis, bukan sekadar memandangnya sebagai hal baru yang terpisah.',
    areas: [
      'Artificial Intelligence',
      'Pengembangan berbantuan AI',
      'Aplikasi berbasis AI',
      'Sistem cerdas',
      'Otomatisasi proses berulang',
      'Penerapan AI untuk masalah dunia nyata',
    ],
    authenticityBoundary:
      'Bidang studi aktif dan eksplorasi praktis; tidak diklaim sebagai spesialisasi riset AI/ML yang sudah mapan.',
  },
  {
    slug: 'automation-and-system-integration',
    corridor: 'technology',
    title: 'Otomatisasi & Integrasi Sistem',
    status: 'Experimenting',
    summary:
      'Menghubungkan aplikasi yang terpisah, mengotomatisasi pemrosesan data, dan mengurangi friksi operasional manual lewat orkestrasi alur kerja.',
    direction:
      'Menguji perkakas otomatisasi seperti n8n bersama API khusus untuk membangun sistem yang saling terhubung secara andal.',
    areas: [
      'Otomatisasi alur kerja',
      'Perkakas seperti n8n',
      'Optimalisasi proses',
      'Integrasi antar aplikasi',
      'Pemrosesan data otomatis',
      'Sistem dan layanan terhubung',
    ],
    authenticityBoundary:
      'Eksperimen berkelanjutan yang bertumpu pada pengalaman integrasi RESTful API.',
  },
  {
    slug: 'infrastructure-and-networking',
    corridor: 'technology',
    title: 'Infrastruktur & Jaringan',
    status: 'Currently Learning',
    summary:
      'Memahami lingkungan fisik dan virtual tempat perangkat lunak berjalan—mulai dari server Linux dan cloud hingga tautan jaringan nirkabel.',
    direction:
      'Memperdalam keterampilan praktis administrasi server, pemantauan infrastruktur, dan konfigurasi jaringan nirkabel point-to-point.',
    areas: [
      'Lingkungan server Linux',
      'Infrastruktur cloud',
      'Deployment & pengelolaan server',
      'Jaringan nirkabel point-to-point',
      'Pemantauan infrastruktur',
      'Konfigurasi jaringan praktis',
    ],
    authenticityBoundary:
      'Pembelajaran praktis dan eksplorasi operasional, bukan sertifikasi spesialis network engineering.',
  },
  {
    slug: 'hardware-and-iot',
    corridor: 'technology',
    title: 'Perangkat Keras & Internet of Things',
    status: 'Experimenting',
    summary:
      'Menghubungkan sistem perangkat lunak dengan sensor fisik, mikrokontroler, dan jalur telemetri untuk pengamatan lingkungan.',
    direction:
      'Mempelajari perilaku mikrokontroler ESP32, kalibrasi sensor, dan akuisisi data di bawah kendala kondisi lapangan nyata.',
    areas: [
      'ESP32 dan mikrokontroler',
      'Sensor & sistem pemantauan',
      'Telemetri & akuisisi data',
      'Integrasi hardware-software',
      'Pemantauan lingkungan',
    ],
    authenticityBoundary:
      'Prototipe eksploratif hardware-software; terpisah dari rekam jejak profesional rekayasa perangkat lunak produksi.',
  },
  {
    slug: 'data-and-intelligent-applications',
    corridor: 'technology',
    title: 'Data & Aplikasi Berbasis Keputusan',
    status: 'Exploring',
    summary:
      'Melangkah dari pencatatan data transaksional menuju sistem pendukung keputusan, analitik, dan visualisasi data yang lebih jernih.',
    direction:
      'Mengeksplorasi bagaimana data operasional dari sistem informasi dapat membantu pengambilan keputusan yang lebih tepat.',
    areas: [
      'Sistem berbasis data',
      'Analitik data',
      'Sistem pendukung keputusan',
      'Visualisasi data',
      'Aplikasi prediktif & cerdas',
    ],
    authenticityBoundary:
      'Eksplorasi konseptual dan terapan yang berangkat dari pengalaman perancangan database transaksional.',
  },
  {
    slug: 'agriculture-and-agribusiness',
    corridor: 'cross-disciplinary',
    title: 'Sistem Agrikultur & Agribisnis',
    status: 'Exploring',
    summary:
      'Mempelajari pertanian bukan hanya sebagai tempat memasang sensor atau aplikasi smart farming, melainkan sebagai industri nyata dan sistem ekonomi yang utuh—mulai dari budidaya hulu dan penanganan pascapanen hingga akses pasar dan model bisnis berkelanjutan.',
    direction:
      'Memahami bagaimana realitas operasional, rantai nilai, potensi ekonomi pedesaan, dan teknologi pendukung saling berinteraksi membangun usaha pertanian yang tahan lama.',
    areas: [
      'Produksi Pertanian',
      'Rantai Nilai Pertanian',
      'Model Bisnis Agribisnis',
      'Pengembangan Ekosistem Pertanian',
      'Teknologi Pertanian (Pendukung)',
    ],
    subdimensions: [
      {
        title: '1. Produksi Pertanian (Agricultural Production)',
        focus: [
          'Realitas budidaya dan pengelolaan lahan pertanian',
          'Aktivitas hulu & efisiensi operasional usaha tani',
          'Memahami tantangan praktis yang dihadapi petani',
          'Praktik pertanian organik & faktor produktivitas',
        ],
      },
      {
        title: '2. Rantai Nilai Pertanian (Value Chain)',
        focus: [
          'Rantai pasok & penanganan pascapanen',
          'Pengolahan dan peningkatan nilai tambah',
          'Distribusi & akses pasar',
          'Relasi antara petani, pemasok, distributor, dan konsumen',
        ],
      },
      {
        title: '3. Model Bisnis Agribisnis (Business Models)',
        focus: [
          'Model bisnis berbasis lahan tani & operasional agribisnis',
          'Kelayakan ekonomi & peluang pasar',
          'Usaha pertanian yang berkelanjutan',
          'Menghubungkan produksi pertanian dengan pasar hilir',
        ],
      },
      {
        title: '4. Pengembangan Pertanian (Agricultural Development)',
        focus: [
          'Ekosistem pertanian & penguatan ekonomi pedesaan',
          'Potensi pertanian lokal & kewirausahaan agrikultur',
          'Inovasi praktis pada industri tradisional',
          'Teknologi diposisikan sebagai pendukung, bukan satu-satunya fokus',
        ],
      },
      {
        title: '5. Teknologi Pertanian (Enabler Terhubung)',
        focus: [
          'Smart farming & pertanian presisi',
          'IoT pertanian, pemantauan tanah & lingkungan tanaman',
          'Sistem data pertanian & platform digital',
        ],
      },
    ],
    authenticityBoundary:
      'Bidang kajian, observasi, dan minat jangka panjang yang penting—BUKAN klaim keahlian profesional di bidang pertanian atau agribisnis.',
  },
  {
    slug: 'entrepreneurship-and-independent-building',
    corridor: 'cross-disciplinary',
    title: 'Kewirausahaan & Pembangunan Inisiatif Mandiri',
    status: 'Aspiring',
    summary:
      'Mengeksplorasi proses menyeluruh mengubah gagasan menjadi inisiatif nyata, produk, layanan, dan kegiatan usaha yang berkelanjutan—tidak terbatas pada produk digital semata.',
    direction:
      'Mengembangkan kemampuan mengenali masalah dan peluang nyata, menilai kelayakan pasar, menghubungkan proses operasional dengan strategi bisnis, dan membangun kemandirian ekonomi jangka panjang.',
    areas: [
      'Identifikasi masalah & peluang nyata',
      'Pengembangan model bisnis & evaluasi pasar',
      'Menghubungkan proses operasional dengan strategi',
      'Pengembangan produk & jasa (digital maupun fisik)',
      'Pengelolaan sumber daya & operasional berkelanjutan',
      'Pengembangan ekonomi lokal & pembangunan mandiri',
    ],
    authenticityBoundary:
      'Arah pengembangan diri dan perjalanan belajar yang sedang berjalan—bukan klaim pencapaian bisnis atau keberhasilan finansial yang sudah mapan.',
  },
  {
    slug: 'learning-and-knowledge-communication',
    corridor: 'cross-disciplinary',
    title: 'Pembelajaran, Pertumbuhan Intelektual & Komunikasi Pengetahuan',
    status: 'Currently Learning',
    summary:
      'Menjadikan belajar sebagai disiplin aktif: memahami topik baru secara mendalam, mengorganisasi informasi dengan rapi, dan mengomunikasikan pemahaman secara jernih lewat tulisan maupun lisan.',
    direction:
      'Mengasah metode belajar mandiri, sintesis lintas disiplin, kemampuan menjelaskan konsep rumit dengan sederhana, serta komunikasi spontan yang terstruktur.',
    areas: [
      'Belajar mandiri & pengumpulan riset',
      'Pengorganisasian pengetahuan & struktur konsep',
      'Menjelaskan ide teknis maupun non-teknis secara jernih',
      'Merangkum konsep & menyusun kerangka gagasan',
      'Public speaking & komunikasi tanya-jawab spontan',
    ],
    authenticityBoundary:
      'Fokus pengembangan kapasitas pribadi yang aktif—tidak diklaim sebagai kualifikasi pengajar, peneliti profesional, atau pembicara publik.',
  },
  {
    slug: 'technology-economy-and-society',
    corridor: 'cross-disciplinary',
    title: 'Teknologi, Ekonomi & Eksplorasi Intelektual Luas',
    status: 'Exploring',
    summary:
      'Mengamati bagaimana teknologi berinteraksi dengan industri tradisional, ekonomi lokal, perilaku manusia, dan pengambilan keputusan sehari-hari.',
    direction:
      'Membangun kepekaan konteks yang lebih luas seputar ekonomi, sistem keuangan, produktivitas, dan dampak sosial yang membumi.',
    areas: [
      'Teknologi untuk dampak sosial & aksesibilitas',
      'Transformasi digital di konteks lokal & pedesaan',
      'Ekonomi, investasi & sistem keuangan',
      'Pengambilan keputusan & perilaku manusia',
      'Tren teknologi & pemecahan masalah sehari-hari',
    ],
    authenticityBoundary:
      'Ketertarikan intelektual dan pengamatan personal—bukan kualifikasi profesional di bidang ekonomi atau keuangan.',
  },
];

export function getExplorationTopics(lang: Locale = 'id'): ExplorationTopic[] {
  return lang === 'id' ? explorationTopicsId : explorationTopicsEn;
}

export const explorationTopics = explorationTopicsEn;

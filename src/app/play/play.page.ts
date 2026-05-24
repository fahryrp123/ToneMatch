import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { GameService, UndertoneType } from '../services/game.service';

export interface UndertoneData {
  id: UndertoneType;
  label: string;
  tagline: string;
  desc: string;
  badges: string[];
  paletteColors: { hex: string; name: string }[];
  outfit: string[];
  lipstick: { color: string; name: string }[];
  blush: { color: string; name: string }[];
  cushion: string[];
  hijab: string[];
  jewelry: string;
  heroGradient: string;
  accentColor: string;
  imgUrl: string;
}

const UNDERTONE_DATA: Record<UndertoneType, UndertoneData> = {
  warm: {
    id: 'warm', label: 'Warm Undertone', tagline: 'Keemasan & Kehangatan Alami',
    desc: 'Kulitmu memiliki rona dasar keemasan yang memukau. Palet warnamu terinspirasi dari sinar matahari terbenam, tanah yang kaya, dan kemilau emas murni.',
    badges: ['GOLDEN HUE', 'EARTH TONES', 'SUN-KISSED'],
    paletteColors: [
      { hex: '#FBD1AD', name: 'Peachy Nude' }, { hex: '#C6A63C', name: 'Antique Gold' },
      { hex: '#8FA17B', name: 'Sage Green' }, { hex: '#B6493B', name: 'Terracotta' },
      { hex: '#D87A5E', name: 'Warm Coral' },
    ],
    outfit: ['Krem Linen', 'Hijau Olive Tua', 'Jingga Burnt', 'Mustard Kuning'],
    lipstick: [
      { color: '#D87A5E', name: 'Wardah: Coral Crush' },
      { color: '#B6493B', name: 'Make Over: Heatwave' },
      { color: '#F27453', name: 'Somethinc: Peach Soda' },
    ],
    blush: [
      { color: '#E28669', name: 'Make Over: Coral Empress' },
      { color: '#DB8F4E', name: 'Wardah: Peach' },
      { color: '#F27453', name: 'Somethinc: Apricot' },
    ],
    cushion: [
      'Make Over Powerstay → W22 Warm Ivory',
      'Wardah Colorfit → 23 Warm Beige',
      'Somethinc → Warm Beige'
    ],
    hijab: ['Nude Khaki', 'Gold Satin Lembut', 'Voal Terracotta', 'Krem Sutera'],
    jewelry: 'Emas & Rose Gold',
    heroGradient: 'linear-gradient(135deg, #BA3668, #E25B81)',
    accentColor: '#C6763C',
    imgUrl: 'assets/images/warm.png',
  },
  cool: {
    id: 'cool', label: 'Cool Undertone', tagline: 'Elegan & Bersih Seperti Salju',
    desc: 'Kulitmu memiliki rona kebiruan atau merah muda yang lembut. Kamu memancarkan aura elegan dan tenang. Warna tajam dan jernih akan memberikan kontras yang sempurna.',
    badges: ['ICY HUES', 'SILVER GLOW', 'BERRY TONES'],
    paletteColors: [
      { hex: '#E4E7FF', name: 'Lavender Mist' }, { hex: '#3B6EE3', name: 'Royal Blue' },
      { hex: '#C8CCCE', name: 'Silver' }, { hex: '#40B869', name: 'Emerald' },
      { hex: '#5A273F', name: 'Deep Plum' },
    ],
    outfit: ['Biru Icy', 'Ungu Dusty', 'Putih Bersih', 'Navy Tua'],
    lipstick: [
      { color: '#DEB8CF', name: 'Wardah: Pink Berry' },
      { color: '#660E21', name: 'Make Over: Hollywood' },
      { color: '#C563CF', name: 'Somethinc: Rosy Pink' },
    ],
    blush: [
      { color: '#DEB8CF', name: 'Make Over: Pink Fantasist' },
      { color: '#C5A0C0', name: 'Wardah: Rose Pink' },
      { color: '#B9A0D5', name: 'Somethinc: Soft Pink' },
    ],
    cushion: [
      'Make Over Powerstay → C20 Cool Ivory',
      'Wardah Colorfit → 21 Pink Ivory',
      'Somethinc → Cool Ivory'
    ],
    hijab: ['Dusty Purple Linen', 'Biru Icy Silk', 'Abu-abu Silver', 'Ungu Lavender'],
    jewelry: 'Perak & Platinum',
    heroGradient: 'linear-gradient(135deg, #755554, #DFB2B8)',
    accentColor: '#4A6CA5',
    imgUrl: 'assets/images/cool.png',
  },
  neutral: {
    id: 'neutral', label: 'Neutral Undertone', tagline: 'Keseimbangan Sempurna',
    desc: 'Kulitmu memiliki keseimbangan sempurna antara rona hangat dan dingin. Kamu beruntung bisa memakai hampir semua warna dengan anggun.',
    badges: ['BALANCED TONES', 'VERSATILE', 'TIMELESS'],
    paletteColors: [
      { hex: '#F3F3DF', name: 'Cream' }, { hex: '#D6A4A5', name: 'Dusty Rose' },
      { hex: '#A2B099', name: 'Sage' }, { hex: '#4D586B', name: 'Soft Navy' },
    ],
    outfit: ['Krem Hangat', 'Dusty Rose', 'Sage Green', 'Navy Soft'],
    lipstick: [
      { color: '#E0A0A0', name: 'Wardah: Pink Nude' },
      { color: '#B5585A', name: 'Make Over: Coquette' },
      { color: '#C8A0B0', name: 'Somethinc: Nude Pink' },
    ],
    blush: [
      { color: '#E0A0A0', name: 'Make Over: Peachy Pink' },
      { color: '#D4B0A0', name: 'Wardah: Soft Pink' },
      { color: '#C8A0B0', name: 'Somethinc: Dusty Rose' },
    ],
    cushion: [
      'Make Over Powerstay → N30 Natural Beige',
      'Wardah Colorfit → 22 Natural',
      'Somethinc → Neutral Beige'
    ],
    hijab: ['Sage Voal', 'Dusty Rose Silk', 'Cream Satin', 'Soft Navy'],
    jewelry: 'Emas & Perak (Bebas Mix!)',
    heroGradient: 'linear-gradient(135deg, #926C6B, #EAC7CA)',
    accentColor: '#926C6B',
    imgUrl: 'assets/images/neutral.png',
  },
  olive: {
    id: 'olive', label: 'Olive Undertone', tagline: 'Eksotis & Kaya Kedalaman',
    desc: 'Kulitmu unik dengan rona kehijauan atau keabu-abuan di bawah permukaan. Kamu bersinar dengan warna earth tones dan jewel tones yang kaya.',
    badges: ['EARTH TONES', 'JEWEL TONES', 'WARM-NEUTRAL'],
    paletteColors: [
      { hex: '#4D6234', name: 'Deep Olive' }, { hex: '#B35C40', name: 'Terracotta' },
      { hex: '#0B4B4C', name: 'Deep Teal' }, { hex: '#D9A036', name: 'Antique Gold' },
    ],
    outfit: ['Olive Tua', 'Terracotta', 'Teal Dalam', 'Cokelat Spice'],
    lipstick: [
      { color: '#A04030', name: 'Wardah: Brown Nude' },
      { color: '#660E21', name: 'Make Over: Brave' },
      { color: '#BB5B48', name: 'Somethinc: Cinnamon' },
    ],
    blush: [
      { color: '#B35C40', name: 'Terracotta' },
      { color: '#EE9E52', name: 'Burnt Peach' },
      { color: '#D4845A', name: 'Warm Rose' },
    ],
    cushion: [
      'Make Over → N30 / neutral agak olive',
      'Wardah → Natural (biasanya paling mendekati)',
      'Somethinc → Neutral Beige / Olive hint'
    ],
    hijab: ['Champagne Satin', 'Burnt Orange Linen', 'Olive Silk Wrap', 'Gold Voal'],
    jewelry: 'Emas Poles & Perunggu',
    heroGradient: 'linear-gradient(135deg, #C28787, #9B6C6C)',
    accentColor: '#7C9151',
    imgUrl: 'assets/images/olive.png',
  },
};

interface QuizQuestion {
  title: string;
  desc: string;
  icon: string;
  options: { id: UndertoneType; label: string; subLabel: string; colors?: string[] }[];
}

@Component({
  selector: 'app-play',
  templateUrl: 'play.page.html',
  styleUrls: ['play.page.scss'],
  standalone: false,
})
export class PlayPage implements OnInit {
  
  // State manajemen kuis
  showIntro = true;
  currentQuestionIndex = 0;
  answers: UndertoneType[] = [];
  finalUndertone: UndertoneType | '' = '';
  showResult = false;
  showRecommendation = false;
  isCalculating = false;
  resultSaved = false;

  // Pertanyaan Kuis
  readonly questions: QuizQuestion[] = [
    {
      title: 'Warna Urat Nadi',
      desc: 'Cek pergelangan tangan bagian dalam di bawah cahaya matahari alami. Warna apa yang paling terlihat pada urat nadimu?',
      icon: 'eye-outline',
      options: [
        { id: 'cool', label: 'Biru atau Ungu', subLabel: 'Sangat jelas terlihat kebiruan', colors: ['#4A6CA5', '#815C9C'] },
        { id: 'warm', label: 'Hijau', subLabel: 'Lebih mengarah ke warna hijau', colors: ['#5EAFA2'] },
        { id: 'neutral', label: 'Biru & Hijau', subLabel: 'Campuran, sulit dibedakan', colors: ['#4EA89B', '#4364B4'] },
        { id: 'olive', label: 'Hijau Keabu-abuan', subLabel: 'Tampak sedikit samar atau abu-abu', colors: ['#838506'] },
      ]
    },
    {
      title: 'Reaksi Sinar Matahari',
      desc: 'Bagaimana reaksi kulitmu jika berjemur di bawah sinar matahari cukup lama (tanpa sunblock)?',
      icon: 'sunny-outline',
      options: [
        { id: 'cool', label: 'Mudah Memerah', subLabel: 'Sering terbakar & kemerahan', colors: [] },
        { id: 'warm', label: 'Mudah Mencoklat', subLabel: 'Kulit menggelap (tanning) dengan mudah', colors: [] },
        { id: 'neutral', label: 'Merah Dulu, Lalu Coklat', subLabel: 'Sedikit merah di awal, lalu menggelap', colors: [] },
        { id: 'olive', label: 'Jarang Terbakar', subLabel: 'Mudah sekali menggelap, tidak pernah merah', colors: [] },
      ]
    },
    {
      title: 'Kesan Warna Kulit',
      desc: 'Lihat kulit wajah atau leher di bawah sinar matahari alami. Kesan warna dasarnya lebih ke…',
      icon: 'sunny-outline',
      options: [
        { id: 'cool', label: 'Merah muda (pink) atau kebiruan', subLabel: 'Rona dingin yang segar', colors: ['#FADADD', '#ADD8E6'] },
        { id: 'warm', label: 'Kuning atau keemasan', subLabel: 'Rona hangat yang bercahaya', colors: ['#FFFACD', '#FFD700'] },
        { id: 'neutral', label: 'Tidak jelas merah muda atau kuning', subLabel: 'Warna seimbang & netral', colors: ['#F5F5DC'] },
        { id: 'olive', label: 'Kehijauan atau Keabu-abuan', subLabel: 'Seperti warna zaitun (olive green)', colors: ['#808000', '#D3D3D3'] },
      ]
    },
    {
      title: 'Tes Tekanan Jari',
      desc: 'Coba tekan jari ke telapak tangan selama 5 detik, lalu lepaskan. Warna bekas tekanannya…',
      icon: 'hand-left-outline',
      options: [
        { id: 'cool', label: 'Merah Muda Kebiruan', subLabel: 'Warna merah yang agak dingin', colors: ['#FFB6C1'] },
        { id: 'warm', label: 'Merah Kekuningan', subLabel: 'Warna merah yang terasa hangat', colors: ['#FF7F50'] },
        { id: 'neutral', label: 'Merah Biasa', subLabel: 'Tidak condong biru atau kuning', colors: ['#FF6347'] },
        { id: 'olive', label: 'Merah Keabu-abuan', subLabel: 'Atau kemerahan tapi tampak kusam', colors: ['#BC8F8F'] },
      ]
    },
    {
      title: 'Warna Putih Mata',
      desc: 'Lihat warna putih mata kamu (sklera) di cermin. Putihnya cenderung…',
      icon: 'eye-outline',
      options: [
        { id: 'cool', label: 'Putih Kebiruan', subLabel: 'Sangat putih dingin', colors: ['#F0F8FF'] },
        { id: 'warm', label: 'Putih Krem / Kekuningan', subLabel: 'Agak gading atau kekuningan', colors: ['#FFFDD0'] },
        { id: 'neutral', label: 'Putih Biasa', subLabel: 'Tidak biru dan tidak krem', colors: ['#FFFFFF'] },
      ]
    }
  ];

  constructor(private router: Router, private gameService: GameService) {}

  ngOnInit() { 
    this.resetAll(); 
  }

  get currentUndertoneData(): UndertoneData | null {
    if (!this.finalUndertone) return null;
    return UNDERTONE_DATA[this.finalUndertone as UndertoneType];
  }

  resetAll() {
    this.showIntro = true;
    this.currentQuestionIndex = 0;
    this.answers = [];
    this.finalUndertone = '';
    this.showResult = false;
    this.showRecommendation = false;
    this.isCalculating = false;
    this.resultSaved = false;
  }

  startQuiz() {
    this.showIntro = false;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  goBack() {
    if (this.showRecommendation) {
      this.showRecommendation = false;
      this.showResult = true;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (this.showResult) {
      this.resetAll();
    } else if (this.currentQuestionIndex > 0 && !this.showIntro) {
      this.currentQuestionIndex--;
      this.answers.pop(); // Hapus jawaban terakhir
    } else if (!this.showIntro) {
      this.showIntro = true;
    } else {
      this.resetAll();
      this.router.navigate(['/tabs/home']);
    }
  }

  selectOption(undertone: UndertoneType) {
    this.answers[this.currentQuestionIndex] = undertone;
    
    // Auto lanjut ke pertanyaan berikutnya setelah sedikit jeda animasi
    setTimeout(() => {
      if (this.currentQuestionIndex < this.questions.length - 1) {
        this.currentQuestionIndex++;
      } else {
        this.calculateResult();
      }
    }, 300);
  }

  calculateResult() {
    this.isCalculating = true;
    
    // Logika perhitungan poin
    const counts: Record<string, number> = { warm: 0, cool: 0, neutral: 0, olive: 0 };
    this.answers.forEach(ans => counts[ans]++);

    // Cari nilai tertinggi
    let max = 0;
    let resultId: UndertoneType = 'neutral';
    
    for (const [key, value] of Object.entries(counts)) {
      if (value > max) {
        max = value;
        resultId = key as UndertoneType;
      }
    }

    // Tangani skenario seri (tie-breaker)
    // Jika ada yang nilainya sama besarnya, condongkan ke neutral atau hasil dari pertanyaan pertama (Urat Nadi - paling akurat)
    const isTie = Object.values(counts).filter(v => v === max).length > 1;
    if (isTie) {
      // Pertanyaan urat nadi memiliki bobot lebih, gunakan jawabannya sebagai penentu
      resultId = this.answers[0]; 
    }

    this.finalUndertone = resultId;

    // Simulasi kalkulasi agar terlihat canggih
    setTimeout(() => {
      this.isCalculating = false;
      this.showResult = true;
      
      if (!this.resultSaved) {
        this.gameService.saveAnalysisResult(this.finalUndertone as UndertoneType);
        this.resultSaved = true;
      }
    }, 1500);
  }

  goToRecommendations() {
    this.showResult = false;
    this.showRecommendation = true;
    setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 50);
  }

  finishAnalysis() {
    this.resetAll();
    this.router.navigate(['/home']);
  }

  getProgressWidth(): number {
    if (this.isCalculating) return 100;
    if (this.showResult || this.showRecommendation) return 100;
    return ((this.currentQuestionIndex) / this.questions.length) * 100;
  }
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Mail, 
  Phone, 
  MapPin, 
  TrendingUp, 
  Award, 
  Briefcase,
  GraduationCap,
  ArrowRight
} from "lucide-react";

const fadeIn = {
  initial: { opacity: 0, y: 15 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, ease: "easeOut" }
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-anua-green selection:text-white font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-sm border-b border-anua-border">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="font-bold text-lg tracking-tighter uppercase">Minsoo Kim</span>
          <div className="hidden md:flex gap-10 text-[11px] uppercase tracking-[0.2em] font-bold text-anua-ink/60">
            <a href="#about" className="hover:text-anua-green transition-colors">About</a>
            <a href="#experience" className="hover:text-anua-green transition-colors">Experience</a>
            <a href="#achievements" className="hover:text-anua-green transition-colors">Achievements</a>
            <a href="#contact" className="hover:text-anua-green transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      <main className="pt-24 pb-20">
        {/* Hero Section */}
        <section id="about" className="max-w-5xl mx-auto px-6 mb-40">
          <motion.div {...fadeIn} className="max-w-4xl">
            <div className="flex items-center gap-2 text-anua-green mb-6">
              <span className="text-[11px] font-bold uppercase tracking-widest">Brand Growth Strategist</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-bold tracking-tight leading-[1.1] mb-8 break-keep">
              본질에 집중하여 <br />
              <span className="text-anua-green">성장을 만드는 전략가.</span>
            </h1>
            <p className="text-xl md:text-2xl text-anua-ink/70 leading-relaxed mb-10 break-keep">
              아누아가 추구하는 '심플함'과 '진정성'의 가치를 이커머스 시장에서 실현합니다. <br className="hidden md:block" />
              불필요한 과정을 덜어내고 데이터와 본질에 집중하여 지속 가능한 성장을 이끌어왔습니다.
            </p>
            <div className="flex flex-col md:flex-row gap-8 text-base text-anua-ink/60">
              <motion.div whileHover={{ x: 5 }} className="flex items-center gap-3 cursor-default">
                <Mail size={18} className="text-anua-green" />
                <span>minsuminam@naver.com</span>
              </motion.div>
              <motion.div whileHover={{ x: 5 }} className="flex items-center gap-3 cursor-default">
                <Phone size={18} className="text-anua-green" />
                <span>010-2596-7848</span>
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* Philosophy Section */}
        <section className="bg-anua-muted py-40 mb-40">
          <div className="max-w-5xl mx-auto px-6 text-center">
            <motion.div {...fadeIn}>
              <h2 className="text-4xl font-bold mb-16">Brand Philosophy</h2>
              <div className="grid md:grid-cols-3 gap-16">
                {[
                  { title: "01. Simplicity", desc: "복잡한 유통 구조를 단순화하여\n고객에게 필요한 가치에 집중합니다." },
                  { title: "02. Honesty", desc: "데이터를 투명하게 분석하고\n진정성 있는 소통으로 신뢰를 쌓습니다." },
                  { title: "03. Growth", desc: "브랜드의 프리미엄 가치를 지키며\n지속 가능한 매출 성장을 견인합니다." }
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    whileHover={{ y: -10 }}
                    className="p-8 bg-white rounded-sm shadow-sm hover:shadow-md transition-all"
                  >
                    <h3 className="text-anua-green font-bold mb-6 uppercase tracking-widest text-sm">{item.title}</h3>
                    <p className="text-base text-anua-ink/70 leading-relaxed whitespace-pre-line break-keep">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="max-w-5xl mx-auto px-6 mb-40">
          <div className="mb-24">
            <h2 className="text-4xl font-bold mb-6">Professional Experience</h2>
            <div className="w-16 h-1 bg-anua-green"></div>
          </div>

          <div className="space-y-20">
            {[
              {
                company: "COSMAX",
                period: "2025.07 - Present",
                role: "과장, OBM 마케팅팀",
                desc: "OBM 브랜드 온라인 영업 및 마케팅 총괄을 담당하며,\n성공적인 인디브랜드 육성을 위한 전략을 수립합니다."
              },
              {
                company: "ELCA Korea",
                period: "2022.11 - 2025.07",
                role: "과장, DCM (에스티로더, 라메르, 아베다)",
                desc: "럭셔리 브랜드 온라인 채널 운영을 통해\n역대 최고 월매출 달성 및 2년 연속 기록을 경신했습니다."
              },
              {
                company: "Handsome",
                period: "2022.06 - 2022.11",
                role: "선임, 향수사업팀",
                desc: "니치향수 '리퀴드 퍼퓸바'의 e커머스 채널 영업을 총괄하며\n성공적인 신규 브랜드 런칭을 주도했습니다."
              },
              {
                company: "Amorepacific",
                period: "2015.09 - 2022.06",
                role: "Professional, 데일리뷰티 e커머스 영업1팀",
                desc: "800여 개 상품 딜 운영 및 '려 더블이펙터'의\n온라인 옴니채널 선런칭 전략을 성공적으로 이끌었습니다."
              }
            ].map((exp, index) => (
              <motion.div 
                key={index}
                {...fadeIn}
                className="flex flex-col md:flex-row gap-8 md:gap-24 pb-16 border-b border-anua-border group cursor-default"
              >
                <div className="md:w-1/4">
                  <span className="text-sm font-bold text-anua-green tracking-widest">{exp.period}</span>
                </div>
                <div className="md:w-3/4">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="text-2xl font-bold mb-2 group-hover:text-anua-green transition-colors duration-300">{exp.company}</h3>
                      <p className="text-sm uppercase tracking-widest font-bold text-anua-ink/40">{exp.role}</p>
                    </div>
                  </div>
                  <p className="text-lg text-anua-ink/70 leading-relaxed whitespace-pre-line break-keep">{exp.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Achievements */}
        <section id="achievements" className="max-w-5xl mx-auto px-6 mb-40">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div 
              {...fadeIn}
              whileHover={{ scale: 1.02 }}
              className="p-16 bg-anua-muted rounded-sm transition-transform duration-300"
            >
              <TrendingUp className="text-anua-green mb-10" size={32} />
              <h3 className="text-2xl font-bold mb-6">역대 최고 매출 경신</h3>
              <p className="text-lg text-anua-ink/70 leading-relaxed break-keep">
                ELCA Korea 아베다 브랜드 담당 시, 단일 채널 기준 역대 최고 월매출을 달성했습니다. 
                2년 연속 성장 기록을 경신하며 목표 대비 104% 성과를 거두었습니다.
              </p>
            </motion.div>

            <motion.div 
              {...fadeIn}
              whileHover={{ scale: 1.02 }}
              className="p-16 bg-anua-muted rounded-sm transition-transform duration-300"
            >
              <Award className="text-anua-green mb-10" size={32} />
              <h3 className="text-2xl font-bold mb-6">옴니채널 전략의 혁신</h3>
              <p className="text-lg text-anua-ink/70 leading-relaxed break-keep">
                '려 더블이펙터' 런칭 시 온라인-오프라인 연계 전략으로 목표 대비 122% 매출을 달성했습니다. 
                SSG 단독 선런칭을 통해 브랜드 파급력을 극대화했습니다.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Education & Skills */}
        <section className="max-w-5xl mx-auto px-6 mb-40">
          <div className="grid md:grid-cols-2 gap-24">
            <motion.div {...fadeIn}>
              <div className="flex items-center gap-4 mb-12">
                <GraduationCap className="text-anua-green" size={24} />
                <h2 className="text-3xl font-bold">Education</h2>
              </div>
              <div className="space-y-8">
                <motion.div whileHover={{ x: 10 }} className="transition-transform">
                  <h4 className="text-xl font-bold mb-2">인하대학교 (Inha University)</h4>
                  <p className="text-sm text-anua-ink/60">행정학과 졸업 | 3.6 / 4.5</p>
                </motion.div>
                <motion.div whileHover={{ x: 10 }} className="transition-transform">
                  <h4 className="text-xl font-bold mb-2">양천고등학교</h4>
                  <p className="text-sm text-anua-ink/60">인문계 졸업</p>
                </motion.div>
              </div>
            </motion.div>

            <motion.div {...fadeIn}>
              <div className="flex items-center gap-4 mb-12">
                <Briefcase className="text-anua-green" size={24} />
                <h2 className="text-3xl font-bold">Expertise</h2>
              </div>
              <div className="flex flex-wrap gap-3">
                {[
                  "E-commerce Strategy", "Multi-channel Operation", "Brand Marketing",
                  "Data Analysis", "Promotion Planning", "Omni-channel Integration",
                  "B2B & B2C Sales", "Luxury Brand Management", "VMI System"
                ].map((skill, i) => (
                  <motion.span 
                    key={i}
                    whileHover={{ scale: 1.1, backgroundColor: "#7C9070", color: "#FFFFFF" }}
                    className="px-6 py-3 border border-anua-border text-xs font-bold uppercase tracking-widest text-anua-ink/60 rounded-sm cursor-default transition-all"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Contact Footer */}
        <footer id="contact" className="border-t border-anua-border pt-32">
          <div className="max-w-5xl mx-auto px-6 text-center">
            <motion.div {...fadeIn}>
              <h2 className="text-4xl font-bold mb-8">Let's Grow Together.</h2>
              <p className="text-lg text-anua-ink/60 mb-16 max-w-md mx-auto leading-relaxed break-keep">
                아누아의 진정성 있는 가치에 저의 이커머스 전문성을 더해 <br className="hidden md:block" />
                함께 더 큰 성장을 만들어가고 싶습니다.
              </p>
              <div className="text-[10px] uppercase tracking-[0.5em] text-anua-ink/20 pb-12 font-bold">
                © 2026 Minsoo Kim. All Rights Reserved.
              </div>
            </motion.div>
          </div>
        </footer>
      </main>
    </div>
  );
}

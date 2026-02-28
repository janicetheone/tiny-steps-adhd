import { Helmet } from 'react-helmet-async'
import './About.css'

function About() {
  return (
    <div className="about-container">
      <Helmet>
        <title>About Tiny Steps: Free Tools Built for ADHD Brains | Tiny Steps</title>
        <meta name="description" content="Tiny Steps is a free collection of tools designed specifically for people with ADHD. Focus timer, breathing exercises, task planner, and more." />
        <meta property="og:title" content="About Tiny Steps | Tools for ADHD Brains" />
        <meta property="og:description" content="Free tools designed specifically for people with ADHD." />
        <meta property="og:url" content="https://tinysteps.app/about" />
        <link rel="canonical" href="https://tinysteps.app/about" />
      </Helmet>
      <div className="page-hero">
        <img
          src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1600&q=80"
          alt=""
          className="page-hero-img"
        />
        <div className="page-hero-overlay"></div>
        <div className="page-hero-content">
          <h1>关于 Tiny Steps</h1>
        </div>
      </div>

      <div className="about-body">
        <section className="about-section">
          <h2>这是什么？</h2>
          <p>
            Tiny Steps 是一个为 ADHD 用户设计的轻量级在线空间。
            我们希望这里能成为你的日常据点，让你感到被理解和被肯定。
          </p>
        </section>

        <section className="about-section">
          <div className="section-photo">
            <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80" alt="" />
          </div>
          <h2>我们的理念</h2>
          <ul>
            <li>人优先，任务其次 — 先照顾情绪和自我认同，再谈任务效率</li>
            <li>低信息量 — 每一屏只做一件事，文字尽量短</li>
            <li>无评判感 — 不用"自律""拖延"等标签压人</li>
          </ul>
        </section>

        <section className="about-section disclaimer">
          <h2>重要声明</h2>
          <p>
            本站不提供医疗或心理诊断建议。所有内容定位为自助支持工具。
          </p>
          <p>
            如果你需要专业帮助，请咨询专业的医疗机构或心理咨询师。
          </p>
        </section>

        <section className="about-section">
          <h2>隐私说明</h2>
          <p>
            我们不收集任何个人身份信息。所有数据都存储在你的浏览器本地。
          </p>
        </section>
      </div>
    </div>
  )
}

export default About

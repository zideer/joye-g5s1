import { chapters } from '../data/chapters.js';
import { friends, newFriends } from '../data/characters.js';
import { categories } from '../data/categories.js';
import { site, seriesPlan } from '../data/site.js';
import { stories, getStoryOfDay } from '../data/stories/index.js';
import { miniStoryCard, storyCard } from '../components/story-card.js';
import { asset } from '../utils/asset.js';
import { escapeHTML, formatDate } from '../utils/dom.js';
import { icon } from '../utils/icons.js';
import { readCount } from '../utils/storage.js';

const hero = () => `
  <section class="hero">
    <div class="hero__text">
      <p class="eyebrow"><span class="eyebrow__line"></span>${site.hero.eyebrow}</p>
      <h1 class="hero__title">${site.hero.titleA}<br /><span class="hero__name">${site.hero.titleB}</span></h1>
      <p class="hero__subtitle">${escapeHTML(site.hero.subtitle)}</p>
      <div class="hero__actions">
        <a class="button button--primary" href="#/stories/1">${icon('book')} 打开我的成长日记</a>
        <button class="button button--ghost" type="button" data-random-story>${icon('shuffle')} 随机读一个故事</button>
      </div>
      <div class="hero__stats" aria-label="系列数据">
        <div><strong>${site.storyCount}</strong><span>篇成长日记</span></div>
        <div><strong>${site.chapterCount}</strong><span>个故事章节</span></div>
        <div><strong>${site.friendCount}</strong><span>个好朋友</span></div>
      </div>
      <div class="hero__progress">
        <div class="hero__progress-head">
          <span>我的阅读足迹</span>
          <span><strong data-read-count>${readCount()}</strong> / ${stories.length}</span>
        </div>
        <div class="progress-track"><span class="progress-bar" data-read-bar style="width:${(readCount() / stories.length) * 100}%"></span></div>
      </div>
    </div>

    <div class="hero__visual">
      <div class="hero__image-wrap">
        <img src="${asset('images/hero/hero.webp')}" alt="于佳宜背着书包站在北楼四层的窗边，窗外是一棵枝叶浓密的大樟树和初秋的天空，阳光落在窗台上" width="1792" height="1024" fetchpriority="high" />
        <span class="hero__sticker hero__sticker--top">${icon('sun')} ${site.hero.stickerTop}</span>
        <span class="hero__sticker hero__sticker--bottom">${icon('clover')} ${site.hero.stickerBottom}</span>
      </div>
      <div class="hero__quote">
        ${icon('quote')}
        <p>“${escapeHTML(site.hero.quote)}”</p>
        <span>—— ${site.hero.quoteBy}</span>
      </div>
    </div>
  </section>
`;

const joyeIntro = () => {
  const joye = friends[0];
  return `
    <section class="section intro" id="joye">
      <div class="section-heading">
        <p class="eyebrow"><span class="eyebrow__line"></span>日记的主人</p>
        <h2>${site.intro.heading}</h2>
        <p>${escapeHTML(site.intro.lead)}</p>
      </div>
      <div class="intro__grid">
        <figure class="intro__portrait">
          <img src="${asset(joye.image)}" alt="${escapeHTML(joye.alt)}" width="900" height="1200" loading="lazy" />
          <figcaption>于佳宜 · Joye · ${joye.age}</figcaption>
        </figure>
        <div class="intro__copy">
          <span class="tag" style="--tag-color:${joye.color};--tag-soft:${joye.soft}">${joye.badge}</span>
          <h3>${escapeHTML(joye.tagline)}</h3>
          <p>${escapeHTML(joye.description)}</p>
          <blockquote class="intro__quote">
            ${icon('quote')}
            <p>“${escapeHTML(joye.quote)}”</p>
          </blockquote>
          <ul class="trait-list" aria-label="佳宜的性格关键词">
            ${joye.traits.map((trait) => `<li>${trait}</li>`).join('')}
          </ul>
          <div class="intro__facts">
            <div><span>擅长</span><p>${escapeHTML(joye.strengths)}</p></div>
            <div><span>还在练习</span><p>${escapeHTML(joye.weakness)}</p></div>
          </div>
          <a class="text-link" href="#/characters">认识四叶草小队和新同学 ${icon('arrowRight')}</a>
        </div>
      </div>
      <div class="hero__stats intro__meta" aria-label="这一册的时间和地点">
        ${site.intro.meta.map((item) => `<div><strong>${item.value}</strong><span>${item.label}</span></div>`).join('')}
      </div>
    </section>
  `;
};

const newFriendFeature = () => {
  return `
    <section class="section intro intro--reverse" id="baby">
      <div class="section-heading">
        <p class="eyebrow"><span class="eyebrow__line"></span>家里的小豆子</p>
        <h2>那个会跑、会问的小家伙，叫于清华</h2>
        <p>他从一岁三个月长到一岁七个半月：会跑，会叫姐姐，会指着天上的云问“那，是什么？”。他的问题，姐姐一条一条都记在本子上。</p>
      </div>
      <div class="intro__grid">
        <figure class="intro__portrait">
          <img src="${asset('images/scenes/play-mat.webp')}" alt="客厅的浅色地垫上，一岁半的男孩扶着沙发站着，脚边散着洞洞书和一只黄绿色的球" width="1024" height="768" loading="lazy" />
          <figcaption>地垫 · 于清华奔跑的起点</figcaption>
        </figure>
        <div class="intro__copy">
          <span class="tag" style="--tag-color:#B56C67;--tag-soft:#FAE8E5">弟弟 · 1 岁 7 个半月</span>
          <h3>一声姐姐，一个问题</h3>
          <p>九月他刚会跑，扶着门框喊姐姐；十二月十二日，他清清楚楚叫了一声“姐姐”；到了一月，他指着天上的东西，问出“那，是什么？”——全家都愣住了。</p>
          <blockquote class="intro__quote">
            ${icon('quote')}
            <p>“那，是什么？”</p>
          </blockquote>
          <ul class="trait-list" aria-label="于清华的关键词">
            <li>会跑</li><li>会指月亮</li><li>会叫姐姐</li><li>会问“那，是什么”</li><li>全家的新中心</li>
          </ul>
          <div class="intro__facts">
            <div><span>擅长</span><p>追着落叶跑，把姐姐的问题本戳出一个个小洞。</p></div>
            <div><span>还在练习</span><p>说话、不发脾气，以及把捡到的东西从嘴里拿出来。</p></div>
          </div>
          <a class="text-link" href="#/stories/24">读《姐姐》 ${icon('arrowRight')}</a>
        </div>
      </div>
    </section>
  `;
};

const characterCards = () => `
  <section class="section characters-preview">
    <div class="section-heading section-heading--split">
      <div>
        <p class="eyebrow"><span class="eyebrow__line"></span>四叶草小队</p>
        <h2>五个人，照旧是四叶草</h2>
        <p>他们不一样，所以在一起的时候，世界会变大一点。</p>
      </div>
      <a class="text-link" href="#/characters">看看他们的故事 ${icon('arrowRight')}</a>
    </div>
    <div class="character-grid character-grid--five">
      ${[...friends, newFriends[0]]
        .map(
          (friend) => `
        <a class="character-card" href="#/characters" style="--character-color:${friend.color};--character-soft:${friend.soft}">
          <div class="character-card__image">
            <img src="${asset(friend.image)}" alt="${escapeHTML(friend.alt)}" width="900" height="1200" loading="lazy" />
            <span class="character-card__badge">${friend.badge}</span>
          </div>
          <div class="character-card__body">
            <h3>${friend.name}<small>${friend.age}</small></h3>
            <p>${escapeHTML(friend.tagline)}</p>
            <span class="character-card__more">${icon('arrowRight')}</span>
          </div>
        </a>
      `
        )
        .join('')}
    </div>
  </section>
`;

const storyEntrance = () => `
  <section class="section story-entrance" id="stories">
    <div class="section-heading section-heading--split">
      <div>
        <p class="eyebrow"><span class="eyebrow__line"></span>${site.storyCount} 篇小日记</p>
        <h2>整个学期，一眼看见</h2>
        <p>从开学第一天黑板上的两个字，到结业日埋进树下的玻璃瓶。每一个小格子，都是一天。</p>
      </div>
      <a class="text-link" href="#/stories">进入全部故事 ${icon('arrowRight')}</a>
    </div>
    <div class="story-wall" aria-label="${site.storyCount} 篇故事快速导航">
      ${stories.map((story) => miniStoryCard(story)).join('')}
    </div>
    <div class="story-entrance__bottom">
      <div>
        <strong>从一个名字开始</strong>
        <p>如果你不知道从哪里读起，可以按顺序，也可以随手翻开一页。</p>
      </div>
      <div class="story-entrance__actions">
        <a class="button button--primary" href="#/stories/1">从第 1 篇开始</a>
        <button class="button button--ghost" type="button" data-random-story>${icon('shuffle')} 随手翻一篇</button>
      </div>
    </div>
    <div class="latest-stories">
      <div class="latest-stories__head">
        <h3>最近的三篇</h3>
        <span>提问课、弟弟学会跑和结业的那只玻璃瓶，都在学期的尾巴上</span>
      </div>
      <div class="story-grid story-grid--three">
        ${stories.slice(-3).map((story) => storyCard(story)).join('')}
      </div>
    </div>
  </section>
`;

const chapterNav = () => `
  <section class="section chapters-preview" id="chapters">
    <div class="section-heading">
      <p class="eyebrow"><span class="eyebrow__line"></span>五个章节</p>
      <h2>五年级上学期，分成五段小路</h2>
      <p>每一段都有自己的天气、问题和长大一点点的地方。</p>
    </div>
    <div class="chapter-grid">
      ${chapters
        .map(
          (chapter) => `
        <a class="chapter-card" href="#/chapters/${chapter.id}" style="--chapter-color:${chapter.color};--chapter-soft:${chapter.soft}">
          <div class="chapter-card__cover">
            <img src="${asset(chapter.cover)}" alt="${escapeHTML(chapter.alt)}" width="1536" height="1024" loading="lazy" />
            <span class="chapter-card__range">${chapter.range}</span>
          </div>
          <div class="chapter-card__body">
            <div class="chapter-card__meta"><span>第 ${chapter.id} 章</span><span>${chapter.dateRange}</span></div>
            <h3>${chapter.title}</h3>
            <p>${escapeHTML(chapter.intro)}</p>
            <span class="chapter-card__theme">${chapter.theme}</span>
          </div>
        </a>
      `
        )
        .join('')}
    </div>
  </section>
`;

const recommendation = () => {
  const story = getStoryOfDay();
  const category = categories[story.category] ?? { label: '故事', color: '#8D735D', soft: '#FBF0D7' };
  return `
    <section class="section recommendation">
      <div class="section-heading section-heading--split">
        <div>
          <p class="eyebrow"><span class="eyebrow__line"></span>今天翻到这一页</p>
          <h2>今日推荐</h2>
          <p>如果今天只读一篇，就读这个小故事吧。</p>
        </div>
        <button class="button button--ghost button--small" type="button" data-random-story>${icon('shuffle')} 换一篇</button>
      </div>
      <article class="recommend-card" style="--recommend-color:${category.color};--recommend-soft:${category.soft}">
        <a class="recommend-card__image" href="#/stories/${story.id}">
          <img src="${asset(story.cover.src)}" alt="${escapeHTML(story.cover.alt)}" width="1024" height="768" loading="lazy" />
        </a>
        <div class="recommend-card__body">
          <div class="recommend-card__meta">
            <span class="tag" style="--tag-color:${category.color};--tag-soft:${category.soft}">${category.label}</span>
            <span>第 ${story.id} 篇</span>
            <time datetime="${story.date}">${formatDate(story.date)}</time>
          </div>
          <h3><a href="#/stories/${story.id}">${escapeHTML(story.title)}</a></h3>
          <p>${escapeHTML(story.summary)}</p>
          <div class="recommend-card__actions">
            <a class="button button--primary" href="#/stories/${story.id}">${icon('book')} 读这一篇</a>
            <a class="text-link" href="#/stories">看看全部 ${icon('arrowRight')}</a>
          </div>
        </div>
      </article>
    </section>
  `;
};

const timeline = () => `
  <section class="section timeline-section">
    <div class="section-heading">
      <p class="eyebrow"><span class="eyebrow__line"></span>成长时间线</p>
      <h2>从九月的一场开学，到一月的一场散学</h2>
      <p>一个学期不长，但足够让一黑板的问题长成一册《问题》，也足够让一个小孩学会：答案不着急，先把问题问清楚——再陪一个比自己小的人，学会跑，学会问。</p>
    </div>
    <ol class="timeline">
      ${chapters
        .map(
          (chapter) => `
        <li class="timeline__item" style="--timeline-color:${chapter.color}">
          <span class="timeline__dot">${String(chapter.id).padStart(2, '0')}</span>
          <div class="timeline__content">
            <span class="timeline__date">${chapter.dateRange}</span>
            <h3><a href="#/chapters/${chapter.id}">${chapter.title}</a></h3>
            <p>${chapter.theme}</p>
            <span class="timeline__range">第 ${chapter.range} 篇</span>
          </div>
        </li>
      `
        )
        .join('')}
    </ol>
  </section>
`;

const twoWorlds = () => `
  <section class="section two-worlds">
    <div class="section-heading">
      <p class="eyebrow"><span class="eyebrow__line"></span>两个小世界</p>
      <h2>家里和学校，各有一半的故事</h2>
      <p>家里的体温计在半夜亮着，学校的黑板上写满问号；一边是问个不停的小家伙，一边是四层楼上那扇对着樟树的窗。</p>
    </div>
    <div class="world-grid">
      <article class="world-card">
        <div class="world-card__image">
          <img src="${asset('images/scenes/play-mat.webp')}" alt="客厅的地毯上，一岁半的男孩穿着米白色针织连体衣，扶着沙发站稳了，脚边摊着洞洞书、一只黄绿色的球和一块积木" width="1024" height="768" loading="lazy" />
        </div>
        <div class="world-card__body">
          <span class="tag" style="--tag-color:#B98A3E;--tag-soft:#FBF0D7">在家里</span>
          <h3>一块地垫，一声“姐姐”</h3>
          <p>九月他刚会跑，一头撞进姐姐怀里；十二月十二日，他清清楚楚叫了一声“姐姐”。全家跟着他重新学说话——把杯子叫成“杯杯”，把樟树叫成“树树”。</p>
          <a class="text-link" href="#/stories/24">读《姐姐》 ${icon('arrowRight')}</a>
        </div>
      </article>
      <article class="world-card">
        <div class="world-card__image">
          <img src="${asset('images/scenes/camphor-window.webp')}" alt="北楼四层的窗边，窗外一棵大樟树的树冠近在眼前，窗台上摊着问题本和一支笔" width="1024" height="768" loading="lazy" />
        </div>
        <div class="world-card__body">
          <span class="tag" style="--tag-color:#5F7A57;--tag-soft:#EDF2E8">在学校</span>
          <h3>一黑板的问题，一树梢的秋天</h3>
          <p>开学第一天，黑板正中写着两个字：问题。一学期下来，问题攒成了一册《问题》；陈老师说：会答的是学生，会问的，才是长大的人。</p>
          <a class="text-link" href="#/stories/1">读《四层楼》 ${icon('arrowRight')}</a>
        </div>
      </article>
    </div>
  </section>
`;

const philosophy = () => `
  <section class="section philosophy">
    <div class="philosophy__intro">
      <p class="eyebrow"><span class="eyebrow__line"></span>创作手记</p>
      <h2>我们想写的，不是“完美小孩”</h2>
      <p>佳宜会在开学那天把黑板上的两个字抄回家，会在流星雨里许一个不肯说的愿，也会在弟弟烧到三十九度二的深夜，抱着体温计坐到天亮。五年级上学期的她开始学一件事：少急着答，多问一问。故事不急着讲道理，只把一天认真记录下来。</p>
      <a class="text-link" href="#/about">读完整的创作手记 ${icon('arrowRight')}</a>
    </div>
    <div class="principles">
      <article class="principle-card">
        <span class="principle-card__icon">${icon('clover')}</span>
        <h3>原创的人物与世界</h3>
        <p>青禾小学、五（3）班、四叶草小队和从大连来的程野，都是为这个系列独立创作的角色与场景。不复制、不仿写任何已有儿童文学的人物关系、语言和插画。</p>
      </article>
      <article class="principle-card">
        <span class="principle-card__icon">${icon('leaf')}</span>
        <h3>从真实的小事出发</h3>
        <p>一黑板写着“问题”的字、一场七个人的流星雨、一声“那，是什么”。成长很少发生在惊天动地的大事里，更多时候，它藏在一个没问出口的问号里。</p>
      </article>
      <article class="principle-card">
        <span class="principle-card__icon">${icon('book')}</span>
        <h3>给亲子共读留一把椅子</h3>
        <p>每篇故事后面有两个问题，不是考试，而是聊天的入口。参考答案只是大人的扶手，孩子自己的回答，才是故事的另一半。</p>
      </article>
    </div>
    <div class="series-strip">
      <div class="series-strip__text">
        <strong>${site.seriesNote}</strong>
        <p>目前完整发布的是 G1-S1、G1-S2、G2-S1、G2-S2、G3-S1、G3-S2、G4-S1、G4-S2 与 G5-S1。其余学期只做规划，不提前用大纲或占位故事冒充正文。</p>
      </div>
      <div class="series-strip__pills">
        ${seriesPlan
          .map(
            (semester) => `<span class="series-pill ${semester.status === 'done' ? 'is-done' : ''}">${semester.code}${semester.status === 'done' ? ' · 已完成' : ''}</span>`
          )
          .join('')}
      </div>
    </div>
  </section>
`;

export const homePage = {
  title: '',
  description: site.description,
  render: () => `
    <div class="page page--home">
      ${hero()}
      <div class="page-shell">
        ${joyeIntro()}
        ${newFriendFeature()}
        ${characterCards()}
        ${storyEntrance()}
        ${chapterNav()}
        ${recommendation()}
        ${timeline()}
        ${twoWorlds()}
        ${philosophy()}
      </div>
    </div>
  `
};

export const chapters = [
  {
    id: 1,
    title: '开学黑板上的两个字',
    range: '01—07',
    storyIds: [1, 2, 3, 4, 5, 6, 7],
    dateRange: '9 月',
    theme: '四层楼、一岁零三个月、黑板上的“问题”',
    intro:
      '九月二日，开学第一天，教室搬到了北楼四层。黑板正中写着两个字：问题。爬楼要多喘两口气，可窗外的樟树第一次整个落在眼里。这个月，我为一道数学题和恒之吵了一中午，中秋节把月饼举到月亮前比了比，弟弟一岁三个月，扶着门框喊姐姐。',
    cover: 'images/chapters/chapter-1.webp',
    alt: '九月清晨的五年级教室，背着书包的女孩站在窗边看着窗外的大樟树，黑板正中留着擦过的粉笔痕迹，晨光落在课桌上',
    color: '#A9852D',
    soft: '#F7F0DC'
  },
  {
    id: 2,
    title: '差七票与七颗流星',
    range: '08—14',
    storyIds: [8, 9, 10, 11, 12, 13, 14],
    dateRange: '10 月',
    theme: '一片海、一场桂花雨、七票的差距和七颗流星',
    intro:
      '国庆节，全家去看海，程野指着海平线教我看方向；桂花落了一地，像下了一场金色的雨；中队选举，我差七票；十月二十二日夜里，流星雨落了一整夜，七个人躺在操场上，一人数到一颗。这个月我还第一次尝到了“没被选上”的味道——原来它不苦，只是有点凉。',
    cover: 'images/chapters/chapter-2.webp',
    alt: '十月的夜晚，七个孩子躺在操场草地上看流星，深蓝夜空划过几道亮线，远处教学楼亮着灯',
    color: '#567D8C',
    soft: '#EAF1F3'
  },
  {
    id: 3,
    title: '三十九度二',
    range: '15—21',
    storyIds: [15, 16, 17, 18, 19, 20, 21],
    dateRange: '11 月',
    theme: '期中卷、立冬的羊汤、半夜的体温计',
    intro:
      '期中卷发下来，我的分数比预估低了三分。立冬那天，奶奶炖了一锅羊肉汤，白汽糊了整扇窗；弟弟半夜烧到三十九度二，全家轮流守着他，体温计在黑暗里亮了一下又一下。家长会上，妈妈被一道 0.999… 难住；《问题》开始凑稿，依菡画封面，清和题字。',
    cover: 'images/chapters/chapter-3.webp',
    alt: '十一月的深夜，客厅一盏台灯亮着，妈妈抱着贴着退热贴的弟弟，爸爸举着体温计，茶几上放着水杯和水盆，窗外是初冬的冷雨',
    color: '#B0722F',
    soft: '#F8EEDF'
  },
  {
    id: 4,
    title: '东头与西头',
    range: '22—28',
    storyIds: [22, 23, 24, 25, 26, 27, 28],
    dateRange: '12 月 — 元旦',
    theme: '初雪、一声姐姐、一出《将相和》',
    intro:
      '十二月三日，下了第一场雪，樟树先白了头。跳绳比赛，我学会了双摇；十二月十二日，弟弟清清楚楚叫了一声“姐姐”；《将相和》排练了三周，我演蔺相如。冬至的汤圆、写给六月的信、元旦爬城隍山——一年的尾巴，又长又暖。',
    cover: 'images/chapters/chapter-4.webp',
    alt: '十二月的雪后校园，大樟树枝头覆着白雪，两个孩子哈着白气走过操场，脚印排成两行',
    color: '#9E4A42',
    soft: '#F7E7E4'
  },
  {
    id: 5,
    title: '问题不会结束',
    range: '29—35',
    storyIds: [29, 30, 31, 32, 33, 34, 35],
    dateRange: '1 月',
    theme: '错题本、提问课、一声“那，是什么”',
    intro:
      '一月，复习、提问课、弟弟会跑了。期末考、发卷子，爸爸说了一句成语，让我想了很久。结业那天，《问题》订成册，题记是“问题不会结束，它会长大”；我们把玻璃瓶埋进樟树下，约好 2031 年 6 月 24 日再挖出来——那一天，弟弟正好两岁。',
    cover: 'images/chapters/chapter-5.webp',
    alt: '一月结业日的教室，讲台上放着一摞用麻绳捆着的蓝色布面手订作文集，封面印着叶子图案，黑板擦得干净，窗外樟树冬绿，阳光斜照',
    color: '#5C6E85',
    soft: '#ECEFF4'
  }
];

export const getChapter = (id) => chapters.find((chapter) => chapter.id === Number(id));

export const getChapterOfStory = (storyId) =>
  chapters.find((chapter) => chapter.storyIds.includes(Number(storyId)));

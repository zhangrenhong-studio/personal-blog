export type Project = {
  title: string;
  category: string;
  description: string;
  href: string;
  external?: boolean;
  tone: 'sky' | 'meadow' | 'apricot' | 'lilac';
};

export const projects: Project[] = [
  {
    title: '知行之路',
    category: '互动学习',
    description: '跟着王阳明走过十个关卡。碰到难题，先想想你会怎么选，再看他当时怎么做，理解阳明心学从何而来。',
    href: 'https://zhangrenhong-studio.github.io/zhixing-journey/',
    external: true,
    tone: 'apricot',
  },
  { title: '英语口语练习', category: '学习小工具', description: '给英语老师做的课堂练习工具，课前可以带全班齐读，也能用来组织听写。', href: 'https://zhangrenhong-studio.github.io/english-oral-practice/', external: true, tone: 'sky' },
  { title: '节点引擎场景', category: '互动学习', description: '把 AI 能力做成老师可以直接用的教学场景。老师也可以自己动手，做出想在课堂上用的内容。', href: 'https://zhangrenhong-studio.github.io/node-era-scenarios/', external: true, tone: 'meadow' },
  { title: '节点视频教程', category: '视频教程', description: '这里是节点引擎的使用教程。打开视频，跟着演示做一遍，就知道怎么上手了。', href: 'http://47.105.94.57/xiaohong/node-engine-tutorials/', external: true, tone: 'apricot' },
  { title: '灵感工作台', category: '个人工作台', description: '把零散灵感、待办和思考接住，慢慢整理成下一步真正能行动的事。', href: 'https://zhangrenhong-studio.github.io/personal-workbench/', external: true, tone: 'lilac' },
  { title: '风里约行', category: '旅行社交', description: '一个人到了陌生城市，想出门却不知道去哪？在这里找条想走的路线，也可以约个有缘人一起出发。', href: 'https://zhangrenhong-studio.github.io/fengli-youyue/preview-v3/', external: true, tone: 'meadow' },
];

export const aboutProject: Project = { title: '认识小红', category: '我的小角落', description: '这里可以初步认识一下小红。读完这封信，我们就算见过面啦。', href: '/about/', tone: 'lilac' };

export type Project = {
  title: string;
  category: string;
  description: string;
  href: string;
  external?: boolean;
  tone: 'sky' | 'meadow' | 'apricot' | 'lilac';
};

export const projects: Project[] = [
  { title: '英语口语练习', category: '学习小工具', description: '用跟读、情景对话和学习记录，帮想开口的人把练习放进每天的几分钟里。', href: 'https://zhangrenhong-studio.github.io/english-oral-practice/', external: true, tone: 'sky' },
  { title: '节点引擎场景', category: '互动学习', description: '把节点能力放进可体验的学习情境，让抽象的 AI 使用方式变得看得见、能上手。', href: 'https://zhangrenhong-studio.github.io/node-era-scenarios/', external: true, tone: 'meadow' },
  { title: '节点视频教程', category: '视频教程', description: '把节点的真实操作拆成连续演示，从输入到结果，帮助新手完成第一次使用。', href: 'http://47.105.94.57/xiaohong/node-engine-tutorials/', external: true, tone: 'apricot' },
  { title: '灵感工作台', category: '个人工作台', description: '把零散灵感、待办和思考接住，慢慢整理成下一步真正能行动的事。', href: 'https://zhangrenhong-studio.github.io/personal-workbench/', external: true, tone: 'lilac' },
  { title: '风里约行', category: '旅行社交', description: '围绕城市空闲时间和轻同行邀约，探索一次“想出发”如何真正发生。', href: 'https://zhangrenhong-studio.github.io/fengli-youyue/preview-v3/', external: true, tone: 'meadow' },
];

export const aboutProject: Project = { title: '认识小红', category: '我的小角落', description: '从北漂、教育产品到日常兴趣，写一点真实的我，也记录我正在成为的人。', href: '/about/', tone: 'lilac' };

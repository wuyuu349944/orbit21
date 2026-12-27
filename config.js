// 只需修改引号内的文字。姓名、生日和落款为空时自动隐藏。
window.BIRTHDAY_CONFIG = {
  name: "王欣然",        // 寿星姓名或昵称
  age: "21" ,   // 两位数年龄
  birthday: "2027年1月2日",    // 例如 2027 年 1 月 2日
  sender: "",      // 信末署名
  letter: [
    "Happy Birthday！！！感谢你抽出时间，浏览到这里。在此首先说一声抱歉，由于时间和技术原因，这个网站不是很完美，甚至会有诸多 bug。由于有两个页面使用了开源代码，所以网站的画风也有不协调之处。一个小提醒，可以在图鉴里面寻找一下隐藏在各个星域的小彩蛋，有些是随机的超级隐藏剧情，作为造物主的我在前期调试中也没有成功触发😭",
    "整个小游戏的主题就是“认识”，相信你慧眼如炬，一下子就看出来了。我想人与人之间需要时间认识，个人本身也需要向内认识。我们都很难知道外人所认识的我们是什么样子，但好在我们能认识自己。所以这样一个全世界独一无二的“认识”企划送给你，祝你在新的一岁中，认识朋友，也认识自己。",
    "最后的最后，再次祝你生日快乐，不仅在生日，更在每一天。感谢你能玩到这里，明年顺利的话，敬请期待 2028 年 1 月 2 日的特别企划！！！2027 年开年大吉！！！期末考试顺利！！！",
    "ps:前面的生日礼物兑换券截图了吗？记得找我兑换大奖~（真实有效版）"
  ]
};
(() => {
 const c=window.BIRTHDAY_CONFIG;
 for(const key of ['name','sender','birthday'])c[key]=c[key].trim();
 if(!Number.isInteger(c.age)||c.age<10||c.age>99)c.age=21;
 const cn=n=>new Intl.NumberFormat('zh-CN-u-nu-hans',{useGrouping:false}).format(n);
 c.previous=cn(c.age-1);c.current=cn(c.age);
 c.roman=['','X','XX','XXX','XL','L','LX','LXX','LXXX','XC'][Math.floor(c.age/10)]+['','I','II','III','IV','V','VI','VII','VIII','IX'][c.age%10];
 c.title='第 '+c.age+' 次公转';
 c.label=[c.name,c.birthday].filter(Boolean).join('　·　');
 document.title=document.title.replace(/第 *21 *次公转/,c.title).replace('21 岁',c.age+' 岁');
 document.addEventListener('DOMContentLoaded',()=>{
 for(const el of document.querySelectorAll('small'))if(!el.children.length&&el.textContent.includes('XXI'))el.textContent=el.textContent.replace('XXI',c.roman);
 const h=document.querySelector('#atlas header');
 if(h&&c.name)h.firstChild.nodeValue='✧　'+c.name+' 的星域图志　';
 });
})();

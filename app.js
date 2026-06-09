const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){localStorage.setItem(k,JSON.stringify(v))},del(k){localStorage.removeItem(k)}};
const uid=p=>p+'_'+Math.random().toString(36).slice(2,9);
const esc=s=>String(s??'').replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const byId=(arr,id)=>arr.find(x=>x.id===id);
const grades=['一年级','二年级','三年级','四年级','五年级','六年级'];
const seedDB={
  schools:[
    {id:'sch_peizhi',name:'培智小学',state:'Johor',status:'已授权'},
    {id:'sch_xinhua',name:'新华小学',state:'Johor',status:'试用中'},
    {id:'sch_mingzhi',name:'明智小学',state:'Melaka',status:'已授权'}
  ],
  teachers:[
    {id:'t_lee',name:'李老师',schoolId:'sch_peizhi',email:'lee@school.test',allowedGrades:['一年级'],allowedCourseIds:['g1w1','g1w2','g1w3','g1w4','g1w5','g1w6','g1w7','g1w8','g1w9','g1w10','g1w11','g1w12']},
    {id:'t_tan',name:'陈老师',schoolId:'sch_peizhi',email:'tan@school.test',allowedGrades:['二年级'],allowedCourseIds:['g1w1','g1w2','g1w3','g1w4']},
    {id:'t_wong',name:'黄老师',schoolId:'sch_xinhua',email:'wong@school.test',allowedGrades:['一年级'],allowedCourseIds:['g1w1','g1w2','g1w3','g1w4','g1w5','g1w6']},
    {id:'t_lim',name:'林老师',schoolId:'sch_mingzhi',email:'lim@school.test',allowedGrades:['一年级','三年级'],allowedCourseIds:['g1w1','g1w2','g1w3','g1w4','g1w5','g1w6','g1w7','g1w8','g1w9','g1w10']}
  ],
  classes:[
    {id:'c_pz_1a',name:'一年级 A 班',grade:'一年级',schoolId:'sch_peizhi',teacherId:'t_lee',assignedCourseIds:['g1w1','g1w2','g1w3','g1w4','g1w5','g1w6','g1w7','g1w8','g1w9','g1w10','g1w11','g1w12']},
    {id:'c_pz_1b',name:'一年级 B 班',grade:'一年级',schoolId:'sch_peizhi',teacherId:'t_lee',assignedCourseIds:['g1w1','g1w2','g1w3','g1w4','g1w5','g1w6','g1w7','g1w8']},
    {id:'c_pz_2a',name:'二年级 A 班',grade:'二年级',schoolId:'sch_peizhi',teacherId:'t_tan',assignedCourseIds:['g1w1','g1w2','g1w3','g1w4']},
    {id:'c_xh_1a',name:'一年级 A 班',grade:'一年级',schoolId:'sch_xinhua',teacherId:'t_wong',assignedCourseIds:['g1w1','g1w2','g1w3','g1w4','g1w5','g1w6']},
    {id:'c_mz_1a',name:'一年级 A 班',grade:'一年级',schoolId:'sch_mingzhi',teacherId:'t_lim',assignedCourseIds:['g1w1','g1w2','g1w3','g1w4','g1w5','g1w6','g1w7','g1w8','g1w9','g1w10']},
    {id:'c_mz_3a',name:'三年级 A 班',grade:'三年级',schoolId:'sch_mingzhi',teacherId:'t_lim',assignedCourseIds:['g1w1','g1w2','g1w3']}
  ],
  students:[
    {id:'s001',name:'陈小明',schoolId:'sch_peizhi',classId:'c_pz_1a',allowedGrades:['一年级'],allowedCourseIds:['g1w1','g1w2','g1w3','g1w4','g1w5','g1w6','g1w7','g1w8','g1w9','g1w10','g1w11','g1w12']},
    {id:'s002',name:'林美琪',schoolId:'sch_peizhi',classId:'c_pz_1a',allowedGrades:['一年级'],allowedCourseIds:['g1w1','g1w2','g1w3','g1w4','g1w5','g1w6']},
    {id:'s003',name:'王俊豪',schoolId:'sch_peizhi',classId:'c_pz_1a',allowedGrades:['一年级'],allowedCourseIds:['g1w1','g1w2','g1w3']},
    {id:'s004',name:'刘欣怡',schoolId:'sch_peizhi',classId:'c_pz_1b',allowedGrades:['一年级'],allowedCourseIds:['g1w1','g1w2','g1w3','g1w4','g1w5','g1w6','g1w7','g1w8']},
    {id:'s005',name:'张宇航',schoolId:'sch_peizhi',classId:'c_pz_1b',allowedGrades:['一年级'],allowedCourseIds:['g1w1','g1w2']},
    {id:'s006',name:'黄凯文',schoolId:'sch_peizhi',classId:'c_pz_2a',allowedGrades:['二年级'],allowedCourseIds:['g1w1','g1w2','g1w3']},
    {id:'s007',name:'吴佳恩',schoolId:'sch_xinhua',classId:'c_xh_1a',allowedGrades:['一年级'],allowedCourseIds:['g1w1','g1w2','g1w3','g1w4','g1w5']},
    {id:'s008',name:'郑明轩',schoolId:'sch_xinhua',classId:'c_xh_1a',allowedGrades:['一年级'],allowedCourseIds:['g1w1','g1w2']},
    {id:'s009',name:'何子萱',schoolId:'sch_mingzhi',classId:'c_mz_1a',allowedGrades:['一年级'],allowedCourseIds:['g1w1','g1w2','g1w3','g1w4','g1w5','g1w6','g1w7','g1w8','g1w9']},
    {id:'s010',name:'郭浩然',schoolId:'sch_mingzhi',classId:'c_mz_1a',allowedGrades:['一年级'],allowedCourseIds:['g1w1','g1w2','g1w3','g1w4']},
    {id:'s011',name:'许嘉豪',schoolId:'sch_mingzhi',classId:'c_mz_3a',allowedGrades:['三年级'],allowedCourseIds:['g1w1']}
  ],
  courses:(window.COURSES||[]).map(c=>({...c,enabled:true,materialIds:[]})),
  materials:[
    {id:'m_demo1',title:'一年级第1周教师手册.pdf',type:'PDF',size:'示范文件',grade:'一年级',courseId:'g1w1',audience:'teacher',note:'示范教材上传记录'},
    {id:'m_demo2',title:'AI小小探险员学习单.docx',type:'DOCX',size:'示范文件',grade:'一年级',courseId:'g1w1',audience:'student',note:'示范学生学习单'}
  ],
  settings:{certRate:80,platformName:'LEAD AI 思维教学平台'}
};
const seedProgress={s001:{g1w1:1,g1w2:1,g1w3:1,g1w4:1,g1w5:1,g1w6:1,g1w7:1,g1w8:1,g1w9:1,g1w10:1},s002:{g1w1:1,g1w2:1,g1w3:1,g1w4:1,g1w5:1,g1w6:1},s003:{g1w1:1,g1w2:1,g1w3:1},s004:{g1w1:1,g1w2:1,g1w3:1,g1w4:1,g1w5:1,g1w6:1,g1w7:1,g1w8:1},s005:{g1w1:1,g1w2:1},s006:{g1w1:1,g1w2:1,g1w3:1},s007:{g1w1:1,g1w2:1,g1w3:1,g1w4:1,g1w5:1},s008:{g1w1:1,g1w2:1},s009:{g1w1:1,g1w2:1,g1w3:1,g1w4:1,g1w5:1,g1w6:1,g1w7:1,g1w8:1,g1w9:1},s010:{g1w1:1,g1w2:1,g1w3:1,g1w4:1},s011:{g1w1:1}};
const seedScores={s001:{g1w1:90,g1w2:100,g1w3:80},s002:{g1w1:80,g1w2:70},s003:{g1w1:60},s004:{g1w1:100,g1w2:80},s007:{g1w1:90},s009:{g1w1:80,g1w2:90},s010:{g1w1:70},s011:{g1w1:60}};
const seedSubmissions=[{studentId:'s001',courseId:'g1w1',answer:'我家有 YouTube 推荐，会推荐我喜欢看的影片。',status:'已批改',score:95,comment:'例子清楚。'},{studentId:'s002',courseId:'g1w1',answer:'扫地机器人会自己走来走去扫地。',status:'已批改',score:88,comment:'很好。'},{studentId:'s004',courseId:'g1w2',answer:'我看到妈妈手机可以听声音。',status:'已提交',score:null,comment:''},{studentId:'s007',courseId:'g1w1',answer:'Siri 会回答问题。',status:'已批改',score:82,comment:'完成。'},{studentId:'s009',courseId:'g1w1',answer:'相机会自动对焦。',status:'已批改',score:90,comment:'观察细心。'}];
function migrateDB(db){
  db=db||structuredClone(seedDB);
  db.courses=db.courses||structuredClone(seedDB.courses);
  db.materials=db.materials||[];
  db.settings=db.settings||{certRate:80,platformName:'LEAD AI 思维教学平台'};
  db.teachers.forEach(t=>{t.allowedGrades=t.allowedGrades||[];t.allowedCourseIds=t.allowedCourseIds||[]});
  db.students.forEach(s=>{s.allowedGrades=s.allowedGrades||[];s.allowedCourseIds=s.allowedCourseIds||[]});
  db.classes.forEach(c=>{c.assignedCourseIds=c.assignedCourseIds||db.courses.filter(x=>x.grade===c.grade).map(x=>x.id).slice(0,c.assignedWeeks||12)});
  return db;
}
const state={role:store.get('lead_role',null),view:store.get('lead_view','dashboard'),courseId:store.get('lead_course','g1w1'),page:1,userId:store.get('lead_user',null),schoolId:store.get('lead_school','sch_peizhi'),classId:store.get('lead_class','c_pz_1a'),db:migrateDB(store.get('lead_db',null)),progress:store.get('lead_progress',seedProgress),scores:store.get('lead_scores',seedScores),submissions:store.get('lead_submissions',seedSubmissions)};
const app=$('#app');
function save(){store.set('lead_role',state.role);store.set('lead_view',state.view);store.set('lead_course',state.courseId);store.set('lead_user',state.userId);store.set('lead_school',state.schoolId);store.set('lead_class',state.classId);store.set('lead_db',state.db);store.set('lead_progress',state.progress);store.set('lead_scores',state.scores);store.set('lead_submissions',state.submissions)}
function toast(msg){const t=document.createElement('div');t.className='toast';t.textContent=msg;document.body.appendChild(t);setTimeout(()=>t.remove(),2200)}
const d=()=>state.db; const courses=()=>d().courses.filter(c=>c.enabled!==false); const course=()=>byId(d().courses,state.courseId)||d().courses[0];
const school=id=>byId(d().schools,id); const teacher=id=>byId(d().teachers,id); const cls=id=>byId(d().classes,id); const student=id=>byId(d().students,id);
function classStudents(cid=state.classId){return d().students.filter(s=>s.classId===cid)}
function teacherClasses(tid=state.userId){return d().classes.filter(c=>c.teacherId===tid)}
function schoolClasses(sid=state.schoolId){return d().classes.filter(c=>c.schoolId===sid)}
function schoolTeachers(sid=state.schoolId){return d().teachers.filter(t=>t.schoolId===sid)}
function studentDone(sid){return Object.values(state.progress[sid]||{}).filter(Boolean).length}
function studentAvg(sid){const vals=Object.values(state.scores[sid]||{});return vals.length?Math.round(vals.reduce((a,b)=>a+b,0)/vals.length):0}
function studentAllowedCourses(sid){const s=student(sid); if(!s)return []; return courses().filter(c=>(!s.allowedGrades?.length||s.allowedGrades.includes(c.grade))&&(!s.allowedCourseIds?.length||s.allowedCourseIds.includes(c.id)))}
function teacherAllowedCourses(tid){const t=teacher(tid); if(!t)return []; return courses().filter(c=>(!t.allowedGrades?.length||t.allowedGrades.includes(c.grade))&&(!t.allowedCourseIds?.length||t.allowedCourseIds.includes(c.id)))}
function classAllowedCourses(cid){const c=cls(cid); if(!c)return []; return courses().filter(x=>(!c.assignedCourseIds?.length||c.assignedCourseIds.includes(x.id))&&(!c.grade||x.grade===c.grade || c.assignedCourseIds?.includes(x.id)))}
function visibleCourses(){
  if(state.role==='student')return studentAllowedCourses(state.userId);
  if(state.role==='teacher'){const a=teacherAllowedCourses(state.userId), ca=classAllowedCourses(state.classId);return a.filter(c=>ca.some(x=>x.id===c.id))}
  return courses();
}
function visibleStudents(){if(state.role==='student')return [student(state.userId)].filter(Boolean); if(state.role==='teacher')return classStudents(state.classId); if(state.role==='school')return d().students.filter(s=>s.schoolId===state.schoolId); return d().students}
function visibleClasses(){if(state.role==='student'){const s=student(state.userId); return s?[cls(s.classId)].filter(Boolean):[]} if(state.role==='teacher')return teacherClasses(); if(state.role==='school')return schoolClasses(); return d().classes}
function completionFor(stus){const total=courses().length||1; return stus.length?Math.round(stus.reduce((a,s)=>a+studentDone(s.id),0)/(stus.length*total)*100):0}
function ensureDefaults(){
  if(state.role==='teacher'&&!teacher(state.userId)){state.userId=d().teachers[0]?.id; state.schoolId=d().teachers[0]?.schoolId}
  if(state.role==='teacher'){const list=teacherClasses(state.userId); if(!list.some(c=>c.id===state.classId)) state.classId=list[0]?.id; const t=teacher(state.userId); if(t) state.schoolId=t.schoolId}
  if(state.role==='student'&&!student(state.userId)){state.userId=d().students[0]?.id}
  if(state.role==='student'){const s=student(state.userId); if(s){state.schoolId=s.schoolId;state.classId=s.classId}}
  if((state.role==='school'||state.role==='admin')&&!school(state.schoolId)) state.schoolId=d().schools[0]?.id;
  if(!course()) state.courseId=d().courses[0]?.id;
  const vc=visibleCourses(); if(vc.length&&!vc.some(c=>c.id===state.courseId)) state.courseId=vc[0].id;
}
function roleName(){return {teacher:'老师端',student:'学生端',school:'学校端',admin:'总后台'}[state.role]||''}
function navItems(){if(state.role==='teacher')return [['dashboard','🏠 老师总览'],['courses','📚 教材课程'],['teach','🖥️ 上课播放'],['studentTasks','📝 作业批改'],['reports','📊 班级报告']]; if(state.role==='student')return [['dashboard','🏠 我的首页'],['courses','📚 我的教材'],['studentTasks','📝 我的作业'],['cert','🏅 徽章证书']]; if(state.role==='school')return [['dashboard','🏫 学校总览'],['schoolTeachers','👩‍🏫 老师学生'],['reports','📊 学校数据'],['cert','🏅 证书名单']]; return [['dashboard','🛠️ 后台总览'],['adminData','🧩 新增修改删除'],['upload','⬆️ 教材上传'],['permissions','🔐 权限设定'],['courses','📚 课程库'],['reports','📊 全平台数据'],['cert','🏅 证书管理']];}
function login(){app.innerHTML=`<div class="login"><div class="hero"><h1>LEAD AI 思维教学平台</h1><p>权限、资料隔离、教材上传、课程授权测试版</p></div><div class="loginGrid"><button onclick="setRole('teacher')"><b>老师端</b><span>看教材、上课、批改自己班级作业</span></button><button onclick="setRole('student')"><b>学生端</b><span>只看自己的课程、作业、证书</span></button><button onclick="setRole('school')"><b>学校端</b><span>看本校老师、班级、学生数据</span></button><button onclick="setRole('admin')"><b>总后台</b><span>新增、修改、删除、上传教材、设定权限</span></button></div></div>`}
window.setRole=r=>{state.role=r;state.view='dashboard';ensureDefaults();save();render()}; window.logout=()=>{state.role=null;save();render()}; window.go=v=>{state.view=v;save();render()};
window.resetDemo=()=>{if(confirm('确定重置所有测试资料？')){store.del('lead_db');store.del('lead_progress');store.del('lead_scores');store.del('lead_submissions');location.reload()}}
function contextPanel(){
  if(state.role==='teacher'){const list=d().teachers; const t=teacher(state.userId); const clsList=teacherClasses(state.userId);return `<label>老师账号</label><select onchange="switchTeacher(this.value)">${list.map(x=>`<option value="${x.id}" ${x.id===state.userId?'selected':''}>${x.name}｜${school(x.schoolId)?.name||''}</option>`).join('')}</select><label>正在查看班级</label><select onchange="state.classId=this.value;save();render()">${clsList.map(c=>`<option value="${c.id}" ${c.id===state.classId?'selected':''}>${c.name}</option>`).join('')}</select><p class="muted">授权教材：${teacherAllowedCourses(t?.id).length} 课</p>`}
  if(state.role==='student'){return `<label>学生账号</label><select onchange="switchStudent(this.value)">${d().students.map(s=>`<option value="${s.id}" ${s.id===state.userId?'selected':''}>${s.name}｜${school(s.schoolId)?.name}｜${cls(s.classId)?.name}</option>`).join('')}</select><p class="muted">可用教材：${studentAllowedCourses(state.userId).length} 课</p>`}
  if(state.role==='school'){return `<label>学校账号</label><select onchange="state.schoolId=this.value;save();render()">${d().schools.map(s=>`<option value="${s.id}" ${s.id===state.schoolId?'selected':''}>${s.name}｜${s.status}</option>`).join('')}</select><p class="muted">只能看本校老师、班级、学生数据。</p>`}
  return `<label>后台查看学校</label><select onchange="state.schoolId=this.value;save();render()">${d().schools.map(s=>`<option value="${s.id}" ${s.id===state.schoolId?'selected':''}>${s.name}</option>`).join('')}</select><p class="muted">后台可管理全部资料，并设定每个教师/学生可使用的年段与教材。</p>`
}
window.switchTeacher=id=>{state.userId=id; const t=teacher(id); state.schoolId=t?.schoolId; state.classId=teacherClasses(id)[0]?.id;save();render()};
window.switchStudent=id=>{state.userId=id; const s=student(id); state.schoolId=s?.schoolId; state.classId=s?.classId;save();render()};
function layout(content){ensureDefaults(); const nav=navItems().map(([v,l])=>`<button class="${state.view===v?'blue':'secondary'}" onclick="go('${v}')">${l}</button>`).join(''); app.innerHTML=`<div class="shell"><aside class="side"><div class="logo"><div class="tiger">🤖</div><div><h1>${esc(d().settings.platformName)}</h1><p>管理测试版</p></div></div><div class="nav">${nav}<button class="secondary" onclick="logout()">↩ 切换身份</button><button class="secondary" onclick="resetDemo()">↺ 重置测试数据</button></div><div class="card mini"><b>当前身份：${roleName()}</b>${contextPanel()}</div></aside><main class="main"><div class="topbar"><div><h2>${pageTitle()}</h2><p class="muted">${esc(state.role==='admin'?'总后台：设定、数据、教材与权限':roleName()+'：已依权限过滤资料')}</p></div><span class="badge blue">${new Date().toLocaleDateString('zh-MY')}</span></div>${content}</main></div>`}
function pageTitle(){return {dashboard:'总览',adminData:'新增 / 修改 / 删除',upload:'教材上传',permissions:'年段与教材权限设定',courses:'教材与课程库',teach:'上课播放',studentTasks:'作业与测验',reports:'数据报告',schoolTeachers:'本校老师与学生',cert:'徽章与证书'}[state.view]||'平台'}
function statCards(stus=visibleStudents()){return `<div class="card stat"><b>${d().schools.length}</b><span>学校</span></div><div class="card stat"><b>${d().teachers.length}</b><span>老师</span></div><div class="card stat"><b>${visibleClasses().length}</b><span>可见班级</span></div><div class="card stat"><b>${stus.length}</b><span>可见学生</span></div><div class="card stat"><b>${completionFor(stus)}%</b><span>平均完成率</span></div><div class="card stat"><b>${d().materials.length}</b><span>已上传教材</span></div>`}
function dashboard(){const stus=visibleStudents(); let detail=''; if(state.role==='teacher')detail=teacherDash(); else if(state.role==='student')detail=studentDash(); else if(state.role==='school')detail=schoolDash(); else detail=adminDash(); const stats=state.role==='student'?'':statCards(stus); layout(`<div class="grid">${stats}${detail}</div>`)}
function teacherDash(){const clsObj=cls(state.classId);return `<div class="card span8"><h3>老师教材与班级</h3><p>当前班级：<b>${clsObj?.name||''}</b>｜学生 ${classStudents(state.classId).length} 人｜可上教材 ${visibleCourses().length} 课</p>${courseCards(visibleCourses().slice(0,6))}</div><div class="card span4"><h3>本班学生</h3>${studentTable(classStudents(state.classId),true)}</div>`}
function studentDash(){const s=student(state.userId); const pct=Math.round(studentDone(s.id)/(courses().length||1)*100); const allowed=visibleCourses(); const certOk=pct>=(d().settings.certRate||80); return `<div class="card span6"><h3>我的学习进度</h3><p class="progress"><i style="width:${pct}%"></i></p><h2>${pct}%</h2><p>${school(s.schoolId)?.name}｜${cls(s.classId)?.name}</p><div class="personalStats"><div><b>${studentDone(s.id)}</b><span>已完成课程</span></div><div><b>${studentAvg(s.id)}</b><span>测验平均</span></div><div><b>${allowed.length}</b><span>可用教材</span></div><div><b>${certOk?'可领取':'未达标'}</b><span>证书状态</span></div></div><button onclick="go('studentTasks')">开始我的作业</button></div><div class="card span6"><h3>我可以使用的教材</h3>${courseCards(allowed)}</div>`}
function schoolDash(){return `<div class="card span7"><h3>${school(state.schoolId)?.name} 数据</h3>${classProgressTable(schoolClasses())}</div><div class="card span5"><h3>本校老师</h3>${teacherTable(schoolTeachers())}</div>`}
function adminDash(){return `<div class="card span12"><h3>后台管理入口</h3><div class="actions"><button onclick="go('adminData')">新增 / 修改 / 删除</button><button class="blue" onclick="go('upload')">上传教材</button><button class="green" onclick="go('permissions')">设定教师/学生权限</button><button class="secondary" onclick="go('reports')">查看全平台数据</button></div><p class="muted">这个版本可测试：学校、老师、班级、学生、课程、教材文件记录的新增修改删除，以及每位老师/学生可使用年段与教材。</p></div><div class="card span6"><h3>学校</h3>${schoolTable()}</div><div class="card span6"><h3>老师</h3>${teacherTable(d().teachers)}</div>`}
function courseCards(list){if(!list.length)return `<div class="empty">暂无可用教材，请到后台设定权限。</div>`;return `<div class="courseList">${list.map(c=>`<div class="courseItem" onclick="selectCourse('${c.id}')"><b>第 ${c.week||'-'} 周：${esc(c.title)}</b><p>${esc(c.grade)}｜${c.badge||'无徽章'}</p></div>`).join('')}</div>`}
function studentTable(stus,compact=false){return `<table class="table"><tr><th>学生</th>${compact?'':'<th>学校/班级</th>'}<th>完成</th><th>平均</th><th>可用教材</th></tr>${stus.map(s=>`<tr><td>${esc(s.name)}</td>${compact?'':`<td>${esc(school(s.schoolId)?.name)}<br><span class="muted">${esc(cls(s.classId)?.name)}</span></td>`}<td>${studentDone(s.id)}</td><td>${studentAvg(s.id)}</td><td>${studentAllowedCourses(s.id).length}</td></tr>`).join('')||'<tr><td colspan="5">暂无资料</td></tr>'}</table>`}
function teacherTable(list){return `<table class="table"><tr><th>老师</th><th>学校</th><th>班级</th><th>授权教材</th></tr>${list.map(t=>`<tr><td>${esc(t.name)}</td><td>${esc(school(t.schoolId)?.name)}</td><td>${teacherClasses(t.id).map(c=>c.name).join('、')||'-'}</td><td>${teacherAllowedCourses(t.id).length}</td></tr>`).join('')||'<tr><td colspan="4">暂无资料</td></tr>'}</table>`}
function schoolTable(){return `<table class="table"><tr><th>学校</th><th>州属</th><th>状态</th><th>老师/学生</th></tr>${d().schools.map(s=>`<tr><td>${esc(s.name)}</td><td>${esc(s.state)}</td><td>${esc(s.status)}</td><td>${schoolTeachers(s.id).length} / ${d().students.filter(x=>x.schoolId===s.id).length}</td></tr>`).join('')}</table>`}
function classProgressTable(list){return `<table class="table"><tr><th>班级</th><th>学校</th><th>老师</th><th>学生</th><th>完成率</th><th>教材数</th></tr>${list.map(c=>{const st=classStudents(c.id);return `<tr><td>${esc(c.name)}</td><td>${esc(school(c.schoolId)?.name)}</td><td>${esc(teacher(c.teacherId)?.name)}</td><td>${st.length}</td><td>${completionFor(st)}%</td><td>${classAllowedCourses(c.id).length}</td></tr>`}).join('')||'<tr><td colspan="6">暂无资料</td></tr>'}</table>`}
window.selectCourse=id=>{state.courseId=id;state.page=1;save();render()};
function coursesView(){const list=visibleCourses(); const c=course(); const mats=d().materials.filter(m=>!m.courseId||m.courseId===c.id); layout(`<div class="grid"><div class="card span4"><h3>可见课程</h3>${courseCards(list)}</div><div class="card span8"><h3>${esc(c.title)}</h3><p><span class="badge blue">${esc(c.grade)}</span> <span class="badge">第 ${c.week} 周</span> <span class="badge green">${esc(c.badge)}</span></p><h4>学习重点</h4><ul>${(c.focus||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul><h4>${state.role==='student'?'我的教材附件':'教材附件'}</h4>${materialList(mats,state.role)}${state.role==='teacher'?'<p><button onclick="go(\'teach\')">开始上课播放</button></p>':''}</div></div>`)}
function materialList(list,role='admin'){if(!list.length)return '<p class="muted">暂无附件。</p>';return `<table class="table"><tr><th>教材</th><th>对象</th><th>年段/课程</th><th>大小</th>${role==='admin'?'<th>操作</th>':''}</tr>${list.map(m=>`<tr><td>${esc(m.title)}<br><span class="muted">${esc(m.type)} ${m.note?('｜'+esc(m.note)):''}</span></td><td>${audienceName(m.audience)}</td><td>${esc(m.grade||'-')} / ${esc(byId(d().courses,m.courseId)?.title||'通用')}</td><td>${esc(m.size||'-')}</td>${role==='admin'?`<td><button class="danger" onclick="deleteMaterial('${m.id}')">删除</button></td>`:''}</tr>`).join('')}</table>`}
function audienceName(a){return {teacher:'老师',student:'学生',school:'学校',all:'全部'}[a]||a}
function teachView(){if(state.role!=='teacher')return dashboard(); const c=course(); const p=(c.pages||[]).find(x=>x.no===state.page)||(c.pages||[])[0]||{title:c.title,body:'暂无页面',illustration:''}; layout(`<div class="card"><div class="row between"><div><span class="badge blue">${cls(state.classId)?.name}</span><h3>${esc(c.title)}</h3></div><div><button class="secondary" onclick="prevPage()">上一页</button><button onclick="nextPage()">下一页</button></div></div><div class="pages">${(c.pages||[]).map(x=>`<button class="pageBtn ${state.page===x.no?'active':''}" onclick="setPage(${x.no})">${x.no}</button>`).join('')}</div><div class="slide"><div><h3>${esc(p.title)}</h3><div class="slideText">${esc(p.body).replace(/\n/g,'<br>')}</div></div><div class="illustration"><div><div class="big">🤖📘</div><b>插图建议</b><p>${esc(p.illustration||'LEAD AI 小助教与小朋友互动。')}</p></div></div></div><p><button class="green" onclick="markClassDone('${c.id}')">标记本班完成本周</button><button class="blue" onclick="go('studentTasks')">进入作业批改</button></p></div>`)}
window.setPage=n=>{state.page=n;render()}; window.prevPage=()=>{state.page=Math.max(1,state.page-1);render()}; window.nextPage=()=>{state.page=Math.min((course().pages||[]).length,state.page+1);render()};
window.markClassDone=id=>{classStudents().forEach(s=>{state.progress[s.id]=state.progress[s.id]||{};state.progress[s.id][id]=1});save();toast('已标记本班完成');render()};
function taskView(){if(state.role==='student')return studentTaskView(); return teacherTaskView()}
function studentTaskView(){const c=course(); const qs=(window.QUIZZES||[]).find(q=>q.courseId===c.id)||{items:[{q:'AI 会不会有心情？',options:['会','不会'],answer:1}]}; const sid=state.userId; const sub=state.submissions.find(x=>x.studentId===sid&&x.courseId===c.id); layout(`<div class="grid"><div class="card span5"><h3>我的作业</h3><label>课程</label><select onchange="state.courseId=this.value;save();render()">${visibleCourses().map(c=>`<option value="${c.id}" ${c.id===state.courseId?'selected':''}>第 ${c.week} 周：${esc(c.title)}</option>`).join('')}</select><div class="qBox"><b>作业题目</b><p>请写下或画出一个你在生活中看到的 AI 例子，并说明它帮你做了什么。</p><textarea id="answer" rows="7">${esc(sub?.answer||'')}</textarea><button onclick="submitStudentWork('${c.id}')">提交作业</button></div>${sub?`<p><span class="badge green">${sub.status}</span> ${esc(sub.comment||'老师还没有批改。')}</p>`:''}</div><div class="card span7"><h3>小测验</h3>${quizHtml(qs)}<button class="blue" onclick="gradeStudentQuiz('${c.id}')">提交测验</button>${state.scores[sid]?.[c.id]!==undefined?`<h3>上次成绩：${state.scores[sid][c.id]} 分</h3>`:''}</div></div>`)}
function quizHtml(quiz){return `<div id="quiz">${quiz.items.map((it,i)=>`<div class="qBox"><b>${i+1}. ${esc(it.q)}</b><div class="options">${it.options.map((o,j)=>`<div class="opt" data-q="${i}" data-a="${j}" onclick="chooseOpt(this)">${String.fromCharCode(65+j)}. ${esc(o)}</div>`).join('')}</div></div>`).join('')}</div>`}
window.chooseOpt=el=>{const q=el.dataset.q; $$(`.opt[data-q="${q}"]`).forEach(x=>x.classList.remove('selected'));el.classList.add('selected')};
window.submitStudentWork=id=>{const ans=$('#answer').value.trim(); if(!ans)return toast('请先输入作业'); const sid=state.userId; state.submissions=state.submissions.filter(x=>!(x.studentId===sid&&x.courseId===id)); state.submissions.push({studentId:sid,courseId:id,answer:ans,status:'已提交',score:null,comment:''}); state.progress[sid]=state.progress[sid]||{}; state.progress[sid][id]=1; save();toast('作业已提交');render()};
window.gradeStudentQuiz=id=>{const quiz=(window.QUIZZES||[]).find(q=>q.courseId===id)||{items:[{answer:1}]}; let ok=0; quiz.items.forEach((it,i)=>{const sel=$(`.opt.selected[data-q="${i}"]`); if(sel&&+sel.dataset.a===it.answer)ok++}); const sc=Math.round(ok/quiz.items.length*100); state.scores[state.userId]=state.scores[state.userId]||{};state.scores[state.userId][id]=sc; if(sc>=70){state.progress[state.userId]=state.progress[state.userId]||{};state.progress[state.userId][id]=1} save();toast(`测验成绩：${sc} 分`);render()};
function teacherTaskView(){const stus=visibleStudents(); const ids=stus.map(s=>s.id); const subs=state.submissions.filter(x=>ids.includes(x.studentId)); layout(`<div class="grid"><div class="card span4"><h3>作业筛选</h3><label>课程</label><select onchange="state.courseId=this.value;save();render()">${visibleCourses().map(c=>`<option value="${c.id}" ${c.id===state.courseId?'selected':''}>第 ${c.week} 周：${esc(c.title)}</option>`).join('')}</select><p class="muted">老师只能批改自己班级；学校只看本校；后台看全部。</p></div><div class="card span8"><h3>提交列表</h3><table class="table"><tr><th>学生</th><th>学校/班级</th><th>课程</th><th>内容</th><th>状态</th><th>操作</th></tr>${subs.map(x=>{const s=student(x.studentId); return `<tr><td>${esc(s?.name)}</td><td>${esc(school(s?.schoolId)?.name)}<br><span class="muted">${esc(cls(s?.classId)?.name)}</span></td><td>${esc(byId(d().courses,x.courseId)?.title||x.courseId)}</td><td>${esc(x.answer).slice(0,30)}</td><td>${x.status}</td><td><button onclick="reviewWork('${x.studentId}','${x.courseId}')">批改</button></td></tr>`}).join('')||'<tr><td colspan="6">暂无作业</td></tr>'}</table></div></div>`)}
window.reviewWork=(sid,cid)=>{const sub=state.submissions.find(x=>x.studentId===sid&&x.courseId===cid); const score=prompt('输入分数',sub.score||90); if(score===null)return; const comment=prompt('输入评语',sub.comment||'完成得不错。')||''; sub.score=+score; sub.comment=comment; sub.status='已批改'; save();render()};
function reportsView(){layout(`<div class="grid">${statCards(visibleStudents())}<div class="card span12"><h3>学生明细</h3>${studentTable(visibleStudents())}</div><div class="card span6"><h3>班级进度</h3>${classProgressTable(visibleClasses())}</div><div class="card span6"><h3>权限规则</h3><table class="table"><tr><th>身份</th><th>可见资料</th></tr><tr><td>老师</td><td>教材 + 自己负责班级 + 已授权年段/课程</td></tr><tr><td>学生</td><td>自己的作业、测验、可用教材、证书</td></tr><tr><td>学校</td><td>本校老师、班级、学生、完成率</td></tr><tr><td>后台</td><td>全部资料 + CRUD + 上传 + 权限设定</td></tr></table></div></div>`)}
function schoolTeachersView(){const sch=school(state.schoolId); layout(`<div class="grid"><div class="card span12"><h3>${esc(sch?.name)}｜老师与学生</h3>${teacherTable(schoolTeachers())}<h3>班级学生</h3>${classProgressTable(schoolClasses())}</div></div>`)}
function certView(){const stus=visibleStudents(); const certRate=d().settings.certRate||80; layout(`<div class="grid"><div class="card span12"><h3>${state.role==='student'?'我的证书':state.role==='school'?'本校证书名单':'证书名单'}</h3><table class="table"><tr><th>学生</th><th>学校</th><th>班级</th><th>完成率</th><th>状态</th></tr>${stus.map(s=>{const pct=Math.round(studentDone(s.id)/(courses().length||1)*100);return `<tr><td>${esc(s.name)}</td><td>${esc(school(s.schoolId)?.name)}</td><td>${esc(cls(s.classId)?.name)}</td><td>${pct}%</td><td>${pct>=certRate?'可发证':'未达标'}</td></tr>`}).join('')}</table></div>${state.role==='student'?certPreview(student(state.userId)):''}</div>`)}
function certPreview(s){const pct=Math.round(studentDone(s.id)/(courses().length||1)*100); if(pct<(d().settings.certRate||80))return `<div class="card span12"><div class="empty">完成率达到 ${d().settings.certRate}% 后可获得证书。你现在是 ${pct}%。</div></div>`; return `<div class="card span12"><div class="cert"><div style="font-size:50px">🏅</div><h2>小学 AI 思维启蒙证书</h2><p>兹证明</p><div class="name">${esc(s.name)}</div><p>已完成 LEAD AI 小学 AI 思维课程阶段学习。</p><p>完成率：${pct}%　测验平均：${studentAvg(s.id)} 分</p><p>LEAD AI</p></div><button onclick="window.print()">打印 / 存成 PDF</button></div>`}
// ---------- Admin CRUD ----------
function adminDataView(){layout(`<div class="grid"><div class="card span12"><h3>新增 / 修改 / 删除资料</h3><div class="tabs"><button onclick="crudTab('schools')">学校</button><button onclick="crudTab('teachers')">老师</button><button onclick="crudTab('classes')">班级</button><button onclick="crudTab('students')">学生</button><button onclick="crudTab('courses')">课程</button></div><div id="crudBox">${crudSection(store.get('lead_crud_tab','schools'))}</div></div></div>`)}
window.crudTab=t=>{store.set('lead_crud_tab',t); $('#crudBox').innerHTML=crudSection(t)};
function crudSection(t){if(t==='schools')return crudSchools(); if(t==='teachers')return crudTeachers(); if(t==='classes')return crudClasses(); if(t==='students')return crudStudents(); return crudCourses()}
function crudSchools(){return `<h3>学校管理</h3><div class="formLine"><input id="schName" placeholder="学校名称"><input id="schState" placeholder="州属"><select id="schStatus"><option>已授权</option><option>试用中</option><option>暂停</option></select><button onclick="addSchool()">新增学校</button></div><table class="table"><tr><th>学校</th><th>州属</th><th>状态</th><th>操作</th></tr>${d().schools.map(s=>`<tr><td><input value="${esc(s.name)}" onchange="editSchool('${s.id}','name',this.value)"></td><td><input value="${esc(s.state)}" onchange="editSchool('${s.id}','state',this.value)"></td><td><select onchange="editSchool('${s.id}','status',this.value)">${['已授权','试用中','暂停'].map(x=>`<option ${x===s.status?'selected':''}>${x}</option>`).join('')}</select></td><td><button class="danger" onclick="deleteSchool('${s.id}')">删除</button></td></tr>`).join('')}</table>`}
window.addSchool=()=>{const name=$('#schName').value.trim(); if(!name)return toast('请输入学校名称'); d().schools.push({id:uid('sch'),name,state:$('#schState').value.trim()||'-',status:$('#schStatus').value});save();render()};
window.editSchool=(id,k,v)=>{byId(d().schools,id)[k]=v;save();toast('已修改')};
window.deleteSchool=id=>{if(!confirm('删除学校会同时删除该校老师、班级、学生。确定？'))return; d().teachers=d().teachers.filter(x=>x.schoolId!==id); d().classes=d().classes.filter(x=>x.schoolId!==id); d().students=d().students.filter(x=>x.schoolId!==id); d().schools=d().schools.filter(x=>x.id!==id); save();render()};
function crudTeachers(){return `<h3>老师管理</h3><div class="formLine"><input id="tName" placeholder="老师姓名"><input id="tEmail" placeholder="email"><select id="tSchool">${d().schools.map(s=>`<option value="${s.id}">${esc(s.name)}</option>`).join('')}</select><button onclick="addTeacher()">新增老师</button></div><table class="table"><tr><th>老师</th><th>Email</th><th>学校</th><th>授权</th><th>操作</th></tr>${d().teachers.map(t=>`<tr><td><input value="${esc(t.name)}" onchange="editTeacher('${t.id}','name',this.value)"></td><td><input value="${esc(t.email)}" onchange="editTeacher('${t.id}','email',this.value)"></td><td><select onchange="editTeacher('${t.id}','schoolId',this.value)">${d().schools.map(s=>`<option value="${s.id}" ${s.id===t.schoolId?'selected':''}>${esc(s.name)}</option>`).join('')}</select></td><td>${(t.allowedGrades||[]).join('、')||'未设'}<br>${teacherAllowedCourses(t.id).length} 课</td><td><button onclick="openPerm('teacher','${t.id}')">设权限</button><button class="danger" onclick="deleteTeacher('${t.id}')">删除</button></td></tr>`).join('')}</table>`}
window.addTeacher=()=>{const name=$('#tName').value.trim(); if(!name)return toast('请输入老师姓名'); d().teachers.push({id:uid('t'),name,email:$('#tEmail').value.trim(),schoolId:$('#tSchool').value,allowedGrades:[],allowedCourseIds:[]});save();render()};
window.editTeacher=(id,k,v)=>{const t=teacher(id);t[k]=v;if(k==='schoolId'){d().classes.filter(c=>c.teacherId===id).forEach(c=>c.schoolId=v)}save();toast('已修改')};
window.deleteTeacher=id=>{if(!confirm('确定删除老师？该老师班级将变成未分配。'))return; d().classes.forEach(c=>{if(c.teacherId===id)c.teacherId=''}); d().teachers=d().teachers.filter(x=>x.id!==id);save();render()};
function crudClasses(){return `<h3>班级管理</h3><div class="formLine"><input id="cName" placeholder="班级名称"><select id="cGrade">${grades.map(g=>`<option>${g}</option>`).join('')}</select><select id="cSchool">${d().schools.map(s=>`<option value="${s.id}">${esc(s.name)}</option>`).join('')}</select><select id="cTeacher">${d().teachers.map(t=>`<option value="${t.id}">${esc(t.name)}</option>`).join('')}</select><button onclick="addClass()">新增班级</button></div><table class="table"><tr><th>班级</th><th>年级</th><th>学校</th><th>老师</th><th>教材</th><th>操作</th></tr>${d().classes.map(c=>`<tr><td><input value="${esc(c.name)}" onchange="editClass('${c.id}','name',this.value)"></td><td><select onchange="editClass('${c.id}','grade',this.value)">${grades.map(g=>`<option ${g===c.grade?'selected':''}>${g}</option>`).join('')}</select></td><td>${esc(school(c.schoolId)?.name)}</td><td><select onchange="editClass('${c.id}','teacherId',this.value)"><option value="">未分配</option>${d().teachers.map(t=>`<option value="${t.id}" ${t.id===c.teacherId?'selected':''}>${esc(t.name)}</option>`).join('')}</select></td><td>${classAllowedCourses(c.id).length} 课</td><td><button onclick="openPerm('class','${c.id}')">设教材</button><button class="danger" onclick="deleteClass('${c.id}')">删除</button></td></tr>`).join('')}</table>`}
window.addClass=()=>{const name=$('#cName').value.trim(); if(!name)return toast('请输入班级名称'); d().classes.push({id:uid('c'),name,grade:$('#cGrade').value,schoolId:$('#cSchool').value,teacherId:$('#cTeacher').value,assignedCourseIds:[]});save();render()};
window.editClass=(id,k,v)=>{const c=cls(id);c[k]=v;if(k==='teacherId'){const t=teacher(v); if(t)c.schoolId=t.schoolId;}save();toast('已修改')};
window.deleteClass=id=>{if(!confirm('确定删除班级？学生将保留但无班级。'))return; d().students.forEach(s=>{if(s.classId===id)s.classId=''}); d().classes=d().classes.filter(x=>x.id!==id);save();render()};
function crudStudents(){return `<h3>学生管理</h3><div class="formLine"><input id="sName" placeholder="学生姓名"><select id="sClass">${d().classes.map(c=>`<option value="${c.id}">${esc(school(c.schoolId)?.name)}｜${esc(c.name)}</option>`).join('')}</select><button onclick="addStudent()">新增学生</button></div><table class="table"><tr><th>学生</th><th>学校/班级</th><th>授权</th><th>操作</th></tr>${d().students.map(s=>`<tr><td><input value="${esc(s.name)}" onchange="editStudent('${s.id}','name',this.value)"></td><td><select onchange="moveStudent('${s.id}',this.value)">${d().classes.map(c=>`<option value="${c.id}" ${c.id===s.classId?'selected':''}>${esc(school(c.schoolId)?.name)}｜${esc(c.name)}</option>`).join('')}</select></td><td>${(s.allowedGrades||[]).join('、')||'未设'}<br>${studentAllowedCourses(s.id).length} 课</td><td><button onclick="openPerm('student','${s.id}')">设权限</button><button class="danger" onclick="deleteStudent('${s.id}')">删除</button></td></tr>`).join('')}</table>`}
window.addStudent=()=>{const name=$('#sName').value.trim(); const c=cls($('#sClass').value); if(!name||!c)return toast('请输入学生姓名'); d().students.push({id:uid('s'),name,schoolId:c.schoolId,classId:c.id,allowedGrades:[c.grade],allowedCourseIds:c.assignedCourseIds||[]});save();render()};
window.editStudent=(id,k,v)=>{student(id)[k]=v;save();toast('已修改')};
window.moveStudent=(id,cid)=>{const c=cls(cid),s=student(id); s.classId=cid;s.schoolId=c?.schoolId;save();toast('已移动')};
window.deleteStudent=id=>{if(!confirm('确定删除学生？'))return; d().students=d().students.filter(x=>x.id!==id); delete state.progress[id]; delete state.scores[id]; state.submissions=state.submissions.filter(x=>x.studentId!==id);save();render()};
function crudCourses(){return `<h3>课程管理</h3><div class="formLine"><input id="courseTitle" placeholder="课程标题"><select id="courseGrade">${grades.map(g=>`<option>${g}</option>`).join('')}</select><input id="courseWeek" type="number" placeholder="周次"><button onclick="addCourse()">新增课程</button></div><table class="table"><tr><th>课程</th><th>年级</th><th>周次</th><th>状态</th><th>操作</th></tr>${d().courses.map(c=>`<tr><td><input value="${esc(c.title)}" onchange="editCourse('${c.id}','title',this.value)"></td><td><select onchange="editCourse('${c.id}','grade',this.value)">${grades.map(g=>`<option ${g===c.grade?'selected':''}>${g}</option>`).join('')}</select></td><td><input type="number" value="${c.week||''}" onchange="editCourse('${c.id}','week',Number(this.value))"></td><td><select onchange="editCourse('${c.id}','enabled',this.value==='true')"><option value="true" ${c.enabled!==false?'selected':''}>启用</option><option value="false" ${c.enabled===false?'selected':''}>停用</option></select></td><td><button onclick="openCourseEditor('${c.id}')">编辑内容</button><button class="danger" onclick="deleteCourse('${c.id}')">删除</button></td></tr>`).join('')}</table>`}
window.addCourse=()=>{const title=$('#courseTitle').value.trim(); if(!title)return toast('请输入课程标题'); const id=uid('course'); d().courses.push({id,title,grade:$('#courseGrade').value,week:+$('#courseWeek').value||1,focus:['新增课程重点'],badge:'学习徽章',pages:[{no:1,title:'第一页',body:'请输入内容',illustration:'插图建议'}],enabled:true,materialIds:[]});save();render()};
window.editCourse=(id,k,v)=>{byId(d().courses,id)[k]=v;save();toast('已修改')};
window.deleteCourse=id=>{if(!confirm('确定删除课程？相关进度仍会保留但不会显示。'))return; d().courses=d().courses.filter(x=>x.id!==id); d().teachers.forEach(t=>t.allowedCourseIds=(t.allowedCourseIds||[]).filter(x=>x!==id)); d().students.forEach(s=>s.allowedCourseIds=(s.allowedCourseIds||[]).filter(x=>x!==id)); d().classes.forEach(c=>c.assignedCourseIds=(c.assignedCourseIds||[]).filter(x=>x!==id)); save();render()};
window.openCourseEditor=id=>{const c=byId(d().courses,id); const focus=prompt('学习重点：每行一个', (c.focus||[]).join('\n')); if(focus!==null)c.focus=focus.split('\n').map(x=>x.trim()).filter(Boolean); const badge=prompt('徽章名称',c.badge||''); if(badge!==null)c.badge=badge; save();render()};
// ---------- Upload ----------
function uploadView(){layout(`<div class="grid"><div class="card span5"><h3>上传教材</h3><p class="muted">测试版会把文件名称、类型、大小记录在浏览器 localStorage；不会真的上传到服务器。上线版才接云端储存或服务器。</p><label>选择文件</label><input type="file" id="fileInput"><label>教材标题</label><input id="matTitle" placeholder="例如：一年级第3周PPT"><label>对象</label><select id="matAudience"><option value="teacher">老师教材</option><option value="student">学生教材</option><option value="school">学校资料</option><option value="all">全部可见</option></select><label>年段</label><select id="matGrade"><option value="">通用</option>${grades.map(g=>`<option>${g}</option>`).join('')}</select><label>关联课程</label><select id="matCourse"><option value="">不关联特定课程</option>${d().courses.map(c=>`<option value="${c.id}">${esc(c.grade)}｜第 ${c.week} 周｜${esc(c.title)}</option>`).join('')}</select><label>备注</label><textarea id="matNote" rows="3"></textarea><button onclick="addMaterialFromForm()">加入教材库</button></div><div class="card span7"><h3>教材库</h3>${materialList(d().materials,'admin')}</div></div>`)}
window.addMaterialFromForm=()=>{const f=$('#fileInput').files[0]; const title=$('#matTitle').value.trim()||f?.name; if(!title)return toast('请选择文件或输入标题'); const m={id:uid('m'),title,type:f?f.name.split('.').pop().toUpperCase():'LINK',size:f?`${Math.round(f.size/1024)} KB`:'-',grade:$('#matGrade').value,courseId:$('#matCourse').value,audience:$('#matAudience').value,note:$('#matNote').value.trim(),createdAt:new Date().toISOString()}; d().materials.push(m); save();toast('教材已加入教材库');render()};
window.deleteMaterial=id=>{if(!confirm('确定删除教材记录？'))return; d().materials=d().materials.filter(m=>m.id!==id);save();render()};
// ---------- Permissions ----------
function permissionsView(){layout(`<div class="grid"><div class="card span12"><h3>权限设定</h3><p class="muted">可设定每位老师、学生、班级可使用的年段与教材。老师端和学生端会依这里自动过滤。</p><div class="tabs"><button onclick="permTab('teacher')">教师权限</button><button onclick="permTab('student')">学生权限</button><button onclick="permTab('class')">班级教材</button></div><div id="permBox">${permSection(store.get('lead_perm_tab','teacher'))}</div></div></div>`)}
window.permTab=t=>{store.set('lead_perm_tab',t); $('#permBox').innerHTML=permSection(t)};
function permSection(t){if(t==='student')return permStudentList(); if(t==='class')return permClassList(); return permTeacherList()}
function permTeacherList(){return `<table class="table"><tr><th>老师</th><th>学校</th><th>年段</th><th>教材</th><th>操作</th></tr>${d().teachers.map(t=>`<tr><td>${esc(t.name)}</td><td>${esc(school(t.schoolId)?.name)}</td><td>${(t.allowedGrades||[]).join('、')||'全部/未设'}</td><td>${(t.allowedCourseIds||[]).length} 课</td><td><button onclick="openPerm('teacher','${t.id}')">设定</button></td></tr>`).join('')}</table>`}
function permStudentList(){return `<table class="table"><tr><th>学生</th><th>班级</th><th>年段</th><th>教材</th><th>操作</th></tr>${d().students.map(s=>`<tr><td>${esc(s.name)}</td><td>${esc(cls(s.classId)?.name)}</td><td>${(s.allowedGrades||[]).join('、')||'全部/未设'}</td><td>${(s.allowedCourseIds||[]).length} 课</td><td><button onclick="openPerm('student','${s.id}')">设定</button></td></tr>`).join('')}</table>`}
function permClassList(){return `<table class="table"><tr><th>班级</th><th>学校</th><th>年级</th><th>教材</th><th>操作</th></tr>${d().classes.map(c=>`<tr><td>${esc(c.name)}</td><td>${esc(school(c.schoolId)?.name)}</td><td>${esc(c.grade)}</td><td>${(c.assignedCourseIds||[]).length} 课</td><td><button onclick="openPerm('class','${c.id}')">设定</button></td></tr>`).join('')}</table>`}
window.openPerm=(type,id)=>{store.set('lead_perm_type',type);store.set('lead_perm_id',id);state.view='permissions';save();render();setTimeout(()=>{const box=$('#permEditor'); if(box)box.scrollIntoView({behavior:'smooth',block:'start'})},50)};
function permEditor(){const type=store.get('lead_perm_type','teacher'), id=store.get('lead_perm_id', type==='student'?d().students[0]?.id:type==='class'?d().classes[0]?.id:d().teachers[0]?.id); let item= type==='student'?student(id):type==='class'?cls(id):teacher(id); if(!item)return ''; const gradeVals=type==='class'?[item.grade]:(item.allowedGrades||[]); const courseVals=type==='class'?(item.assignedCourseIds||[]):(item.allowedCourseIds||[]); return `<div id="permEditor" class="card inner"><h3>正在设定：${type==='teacher'?'老师':type==='student'?'学生':'班级'}｜${esc(item.name||item.title)}</h3><h4>可使用年段</h4><div class="checkGrid">${grades.map(g=>`<label><input type="checkbox" class="permGrade" value="${g}" ${gradeVals.includes(g)?'checked':''} ${type==='class'?'disabled':''}> ${g}</label>`).join('')}</div><h4>可使用教材</h4><div class="checkGrid coursesCheck">${d().courses.map(c=>`<label><input type="checkbox" class="permCourse" value="${c.id}" ${courseVals.includes(c.id)?'checked':''}> ${esc(c.grade)} 第${c.week}周：${esc(c.title)}</label>`).join('')}</div><button class="green" onclick="savePerm('${type}','${id}')">保存权限</button><button class="secondary" onclick="selectAllPerm(true)">全选教材</button><button class="secondary" onclick="selectAllPerm(false)">清空教材</button></div>`}
window.selectAllPerm=v=>{$$('.permCourse').forEach(x=>x.checked=v)};
window.savePerm=(type,id)=>{const g=$$('.permGrade').filter(x=>x.checked).map(x=>x.value), c=$$('.permCourse').filter(x=>x.checked).map(x=>x.value); if(type==='teacher'){const t=teacher(id); t.allowedGrades=g;t.allowedCourseIds=c} else if(type==='student'){const s=student(id);s.allowedGrades=g;s.allowedCourseIds=c} else {const cl=cls(id); cl.assignedCourseIds=c} save();toast('权限已保存');render()};
const oldPermSection=permSection; permSection=function(t){return oldPermSection(t)+permEditor()};
function render(){if(!state.role)return login(); ensureDefaults(); if(state.view==='dashboard')return dashboard(); if(state.view==='courses')return coursesView(); if(state.view==='teach')return teachView(); if(state.view==='studentTasks')return taskView(); if(state.view==='reports')return reportsView(); if(state.view==='schoolTeachers')return schoolTeachersView(); if(state.view==='cert')return certView(); if(state.view==='adminData')return adminDataView(); if(state.view==='upload')return uploadView(); if(state.view==='permissions')return permissionsView(); dashboard()}
render();


// ===== Certificate template editor enhancement =====
function defaultCertificateTemplate(){
  return {
    title:'小学 AI 思维启蒙证书',
    subtitle:'LEAD AI 思维教学平台',
    intro:'兹证明',
    body:'{studentName} 已完成 LEAD AI 小学 AI 思维课程阶段学习。',
    footer:'完成率：{completion}%　测验平均：{avg} 分\n学校：{school}　班级：{className}\n发证单位：LEAD AI',
    titleTop:10,
    titleSize:34,
    subtitleTop:21,
    subtitleSize:18,
    introTop:34,
    introSize:22,
    nameTop:43,
    nameSize:42,
    bodyTop:58,
    bodySize:21,
    footerTop:78,
    footerSize:18,
    align:'center',
    borderColor:'#f59e0b',
    textColor:'#202124',
    accentColor:'#2563eb',
    backgroundImage:''
  }
}
function ensureCertificateTemplate(){
  d().settings = d().settings || {};
  d().settings.certRate = d().settings.certRate || 80;
  d().settings.certificateTemplate = Object.assign(defaultCertificateTemplate(), d().settings.certificateTemplate || {});
  return d().settings.certificateTemplate;
}
function fillCertText(text,s){
  const pct=Math.round(studentDone(s.id)/(courses().length||1)*100);
  const map={
    '{studentName}': s.name || '',
    '{completion}': String(pct),
    '{avg}': String(studentAvg(s.id)),
    '{school}': school(s.schoolId)?.name || '',
    '{className}': cls(s.classId)?.name || '',
    '{date}': new Date().toLocaleDateString('zh-MY')
  };
  let out=String(text||'');
  Object.entries(map).forEach(([k,v])=>{ out = out.split(k).join(v); });
  return esc(out).replace(/\n/g,'<br>');
}
function certPreviewCard(s,showButton=true){
  const tpl = ensureCertificateTemplate();
  const pct=Math.round(studentDone(s.id)/(courses().length||1)*100);
  if(pct<(d().settings.certRate||80))return `<div class="card span12"><div class="empty">完成率达到 ${(d().settings.certRate||80)}% 后可获得证书。${state.role==='student'?'你现在是 '+pct+'%。':'该学生目前为 '+pct+'%。'}</div></div>`;
  const bgStyle = tpl.backgroundImage ? `background-image:url('${tpl.backgroundImage}');background-size:cover;background-position:center;` : 'background:linear-gradient(135deg,#fffdf7,#fff8ec);';
  return `<div class="card span12"><div class="certAdvanced" id="printCert" style="${bgStyle}border-color:${esc(tpl.borderColor)};color:${esc(tpl.textColor)};text-align:${esc(tpl.align)};">
    <div class="certLayer title" style="top:${tpl.titleTop}%;font-size:${tpl.titleSize}px;color:${esc(tpl.textColor)};">${esc(tpl.title)}</div>
    <div class="certLayer subtitle" style="top:${tpl.subtitleTop}%;font-size:${tpl.subtitleSize}px;color:${esc(tpl.accentColor)};">${esc(tpl.subtitle)}</div>
    <div class="certLayer intro" style="top:${tpl.introTop}%;font-size:${tpl.introSize}px;">${esc(tpl.intro)}</div>
    <div class="certLayer name" style="top:${tpl.nameTop}%;font-size:${tpl.nameSize}px;color:${esc(tpl.accentColor)};">${esc(s.name)}</div>
    <div class="certLayer body" style="top:${tpl.bodyTop}%;font-size:${tpl.bodySize}px;">${fillCertText(tpl.body,s)}</div>
    <div class="certLayer footer" style="top:${tpl.footerTop}%;font-size:${tpl.footerSize}px;">${fillCertText(tpl.footer,s)}</div>
  </div>${showButton?`<div class="actions noPrint"><button onclick="window.print()">打印 / 存成 PDF</button></div>`:''}</div>`;
}
function certTemplateEditor(){
  const tpl = ensureCertificateTemplate();
  const eligible = d().students.filter(s=>Math.round(studentDone(s.id)/(courses().length||1)*100) >= (d().settings.certRate||80));
  const previewId = store.get('lead_cert_preview_student', eligible[0]?.id || d().students[0]?.id || '');
  const previewStudent = student(previewId) || eligible[0] || d().students[0];
  return `<div class="card span5 noPrint"><h3>证书版型编辑器</h3>
    <p class="muted">可上传证书底图、修改标题与内文，并调整文字排版位置。支援变量：{studentName}、{completion}、{avg}、{school}、{className}、{date}</p>
    <label>预览学生</label><select onchange="selectCertPreviewStudent(this.value)">${d().students.map(s=>`<option value="${s.id}" ${s.id===previewId?'selected':''}>${esc(s.name)}｜${esc(school(s.schoolId)?.name||'')}</option>`).join('')}</select>
    <label>证书标题</label><input id="ct_title" value="${esc(tpl.title)}">
    <label>副标题</label><input id="ct_subtitle" value="${esc(tpl.subtitle)}">
    <label>引言文字</label><input id="ct_intro" value="${esc(tpl.intro)}">
    <label>主体内容</label><textarea id="ct_body" rows="3">${esc(tpl.body)}</textarea>
    <label>页尾内容</label><textarea id="ct_footer" rows="4">${esc(tpl.footer)}</textarea>
    <div class="grid" style="margin-top:10px">
      <div class="span6"><label>文字对齐</label><select id="ct_align"><option value="center" ${tpl.align==='center'?'selected':''}>置中</option><option value="left" ${tpl.align==='left'?'selected':''}>靠左</option><option value="right" ${tpl.align==='right'?'selected':''}>靠右</option></select></div>
      <div class="span6"><label>发证门槛 (%)</label><input id="ct_rate" type="number" min="0" max="100" value="${d().settings.certRate||80}"></div>
      <div class="span4"><label>边框颜色</label><input id="ct_border" type="color" value="${esc(tpl.borderColor)}"></div>
      <div class="span4"><label>主文字颜色</label><input id="ct_text" type="color" value="${esc(tpl.textColor)}"></div>
      <div class="span4"><label>强调色</label><input id="ct_accent" type="color" value="${esc(tpl.accentColor)}"></div>
    </div>
    <h4>位置与字级</h4>
    <div class="miniGrid">
      ${certControl('标题', 'titleTop', tpl.titleTop, 'titleSize', tpl.titleSize)}
      ${certControl('副标题', 'subtitleTop', tpl.subtitleTop, 'subtitleSize', tpl.subtitleSize)}
      ${certControl('引言', 'introTop', tpl.introTop, 'introSize', tpl.introSize)}
      ${certControl('姓名', 'nameTop', tpl.nameTop, 'nameSize', tpl.nameSize)}
      ${certControl('主体', 'bodyTop', tpl.bodyTop, 'bodySize', tpl.bodySize)}
      ${certControl('页尾', 'footerTop', tpl.footerTop, 'footerSize', tpl.footerSize)}
    </div>
    <label>上传证书底图</label><input type="file" id="ct_bg" accept="image/*">
    <div class="actions"><button class="green" onclick="saveCertTemplate()">保存证书版型</button><button class="secondary" onclick="resetCertTemplate()">恢复默认版型</button><button class="secondary" onclick="clearCertBg()">移除底图</button></div>
  </div>
  <div class="card span7"><h3>证书即时预览</h3>${previewStudent?certPreviewCard(previewStudent,false):'<div class="empty">暂无可预览学生</div>'}</div>`;
}
function certControl(label, topKey, topVal, sizeKey, sizeVal){
  return `<div class="miniCard"><b>${label}</b><label>上边距 ${topVal}%</label><input id="ct_${topKey}" type="range" min="0" max="90" value="${topVal}"><label>字级 ${sizeVal}px</label><input id="ct_${sizeKey}" type="range" min="12" max="60" value="${sizeVal}"></div>`;
}
window.selectCertPreviewStudent = v => { store.set('lead_cert_preview_student', v); render(); };
window.clearCertBg = ()=>{ ensureCertificateTemplate().backgroundImage=''; save(); toast('已移除底图'); render(); };
window.resetCertTemplate = ()=>{ if(!confirm('确定恢复默认证书版型？')) return; d().settings.certificateTemplate = defaultCertificateTemplate(); save(); render(); };
window.saveCertTemplate = ()=>{
  const tpl = ensureCertificateTemplate();
  const fields = ['title','subtitle','intro','body','footer','align','border','text','accent','rate','titleTop','titleSize','subtitleTop','subtitleSize','introTop','introSize','nameTop','nameSize','bodyTop','bodySize','footerTop','footerSize'];
  tpl.title = $('#ct_title').value.trim();
  tpl.subtitle = $('#ct_subtitle').value.trim();
  tpl.intro = $('#ct_intro').value.trim();
  tpl.body = $('#ct_body').value;
  tpl.footer = $('#ct_footer').value;
  tpl.align = $('#ct_align').value;
  tpl.borderColor = $('#ct_border').value;
  tpl.textColor = $('#ct_text').value;
  tpl.accentColor = $('#ct_accent').value;
  d().settings.certRate = Math.max(0,Math.min(100,Number($('#ct_rate').value)||80));
  ['titleTop','titleSize','subtitleTop','subtitleSize','introTop','introSize','nameTop','nameSize','bodyTop','bodySize','footerTop','footerSize'].forEach(k=>tpl[k]=Number($('#ct_'+k).value)||tpl[k]);
  const file = $('#ct_bg').files[0];
  if(file){
    const reader = new FileReader();
    reader.onload = e => { tpl.backgroundImage = e.target.result; save(); toast('证书版型已保存'); render(); };
    reader.readAsDataURL(file);
    return;
  }
  save(); toast('证书版型已保存'); render();
};
certPreview = function(s){ return certPreviewCard(s,true); };
certView = function(){
  ensureCertificateTemplate();
  const stus=visibleStudents();
  const certRate=d().settings.certRate||80;
  let extra='';
  if(state.role==='student') extra = certPreview(student(state.userId));
  if(state.role==='admin') extra = certTemplateEditor();
  layout(`<div class="grid"><div class="card span12"><h3>${state.role==='student'?'我的证书':state.role==='school'?'本校证书名单':state.role==='admin'?'证书名单与版型':'证书名单'}</h3><table class="table"><tr><th>学生</th><th>学校</th><th>班级</th><th>完成率</th><th>状态</th></tr>${stus.map(s=>{const pct=Math.round(studentDone(s.id)/(courses().length||1)*100);return `<tr><td>${esc(s.name)}</td><td>${esc(school(s.schoolId)?.name)}</td><td>${esc(cls(s.classId)?.name)}</td><td>${pct}%</td><td>${pct>=certRate?'可发证':'未达标'}</td></tr>`}).join('')}</table></div>${extra}</div>`);
};
ensureCertificateTemplate();
save();
render();

// ===== Weekly quiz bank enhancement: choice / true-false / matching =====
function quizSeedFromLegacy(course){
  const legacy = (window.QUIZZES||[]).find(q=>q.courseId===course.id);
  if(legacy && legacy.items?.length){
    return {
      courseId: course.id,
      items: [
        {id:uid('q'), type:'choice', q: legacy.items[0].q, options: legacy.items[0].options, answer: legacy.items[0].answer},
        {id:uid('q'), type:'truefalse', q:`${course.title}：AI 没有真正的心情，只会根据资料和指令工作。`, options:['是','不是'], answer:0},
        {id:uid('q'), type:'matching', q:`${course.title}：请完成配对`, pairs:[
          {left:'AI', right:'依照资料和指令工作'},
          {left:'人类', right:'有感受和想法'},
          {left:'普通机器', right:'只会固定动作'}
        ]}
      ]
    };
  }
  return defaultQuizForCourse(course);
}
function defaultQuizForCourse(course){
  return {courseId:course.id,items:[
    {id:uid('q'),type:'choice',q:`${course.title}：这堂课主要学习什么？`,options:['认识 AI 的能力与限制','学习煮饭','学习体育比赛'],answer:0},
    {id:uid('q'),type:'truefalse',q:'AI 跟人一样有心情，会因为被骂而伤心。',options:['是','不是'],answer:1},
    {id:uid('q'),type:'matching',q:'请把词语和意思配对',pairs:[
      {left:'AI',right:'聪明小帮手'},
      {left:'指令',right:'告诉 AI 要做什么'},
      {left:'资料',right:'AI 判断时会用到的内容'}
    ]}
  ]};
}
function ensureWeeklyQuizzes(){
  d().quizzes = d().quizzes || [];
  d().courses.forEach(c=>{
    if(!d().quizzes.some(q=>q.courseId===c.id)) d().quizzes.push(quizSeedFromLegacy(c));
  });
  d().quizzes = d().quizzes.filter(q=>d().courses.some(c=>c.id===q.courseId));
  return d().quizzes;
}
function getQuiz(courseId){ensureWeeklyQuizzes(); return d().quizzes.find(q=>q.courseId===courseId) || defaultQuizForCourse(byId(d().courses,courseId)||{id:courseId,title:'课程'});}
function shuffleRights(pairs){return [...pairs.map(p=>p.right)].sort((a,b)=>a.localeCompare(b,'zh-Hans'));}
quizHtml = function(quiz){
  quiz = quiz || getQuiz(state.courseId);
  return `<div id="quiz">${quiz.items.map((it,i)=>{
    if(it.type==='matching'){
      const rights = shuffleRights(it.pairs||[]);
      return `<div class="qBox"><b>${i+1}. [配对题] ${esc(it.q)}</b><div class="matchBox">${(it.pairs||[]).map((p,j)=>`<div class="matchRow"><span>${esc(p.left)}</span><select data-q="${i}" data-pair="${j}" class="matchSel"><option value="">请选择</option>${rights.map(r=>`<option value="${esc(r)}">${esc(r)}</option>`).join('')}</select></div>`).join('')}</div></div>`;
    }
    const label = it.type==='truefalse'?'[是非题]':'[选择题]';
    return `<div class="qBox"><b>${i+1}. ${label} ${esc(it.q)}</b><div class="options">${(it.options||[]).map((o,j)=>`<div class="opt" data-q="${i}" data-a="${j}" onclick="chooseOpt(this)">${String.fromCharCode(65+j)}. ${esc(o)}</div>`).join('')}</div></div>`;
  }).join('')}</div>`;
};
gradeStudentQuiz = function(id){
  const quiz = getQuiz(id); let ok=0;
  quiz.items.forEach((it,i)=>{
    if(it.type==='matching'){
      const allOk=(it.pairs||[]).every((p,j)=>{const sel=$(`.matchSel[data-q="${i}"][data-pair="${j}"]`);return sel && sel.value===p.right});
      if(allOk) ok++;
    }else{
      const sel=$(`.opt.selected[data-q="${i}"]`); if(sel && +sel.dataset.a===Number(it.answer)) ok++;
    }
  });
  const sc=Math.round(ok/(quiz.items.length||1)*100);
  state.scores[state.userId]=state.scores[state.userId]||{}; state.scores[state.userId][id]=sc;
  if(sc>=70){state.progress[state.userId]=state.progress[state.userId]||{}; state.progress[state.userId][id]=1;}
  save();toast(`测验成绩：${sc} 分`);render();
};
const previousStudentTaskView = studentTaskView;
studentTaskView = function(){
  const c=course(); const qs=getQuiz(c.id); const sid=state.userId; const sub=state.submissions.find(x=>x.studentId===sid&&x.courseId===c.id);
  layout(`<div class="grid"><div class="card span5"><h3>我的作业</h3><label>课程</label><select onchange="state.courseId=this.value;save();render()">${visibleCourses().map(c=>`<option value="${c.id}" ${c.id===state.courseId?'selected':''}>${esc(c.grade)} 第 ${c.week} 周：${esc(c.title)}</option>`).join('')}</select><div class="qBox"><b>作业题目</b><p>请写下或画出一个你在生活中看到的 AI 例子，并说明它帮你做了什么。</p><textarea id="answer" rows="7">${esc(sub?.answer||'')}</textarea><button onclick="submitStudentWork('${c.id}')">提交作业</button></div>${sub?`<p><span class="badge green">${sub.status}</span> ${esc(sub.comment||'老师还没有批改。')}</p>`:''}</div><div class="card span7"><h3>每周小测验</h3><p class="muted">本周测验包含：选择题、是非题、配对题。</p>${quizHtml(qs)}<button class="blue" onclick="gradeStudentQuiz('${c.id}')">提交测验</button>${state.scores[sid]?.[c.id]!==undefined?`<h3>上次成绩：${state.scores[sid][c.id]} 分</h3>`:''}</div></div>`);
};
function quizBankView(){
  ensureWeeklyQuizzes();
  const selectedCourse = byId(d().courses,state.courseId) || d().courses[0];
  const quiz = getQuiz(selectedCourse.id);
  layout(`<div class="grid"><div class="card span4"><h3>测验课程选择</h3><p class="muted">每个年段、每一周都必须绑定一个小测验。新增课程后，系统会自动建立默认测验。</p><label>课程</label><select onchange="state.courseId=this.value;save();render()">${d().courses.map(c=>`<option value="${c.id}" ${c.id===state.courseId?'selected':''}>${esc(c.grade)}｜第 ${c.week} 周｜${esc(c.title)}</option>`).join('')}</select><div class="stat">${quiz.items.length}</div><p>目前题数</p></div><div class="card span8"><h3>${esc(selectedCourse.grade)} 第 ${selectedCourse.week} 周：${esc(selectedCourse.title)}</h3>${quizAdminList(quiz)}</div><div class="card span12"><h3>新增题目</h3>${quizAddForm(selectedCourse.id)}</div><div class="card span12"><h3>学生端预览</h3>${quizHtml(quiz)}</div></div>`);
}
function quizAdminList(quiz){
  return `<table class="table"><tr><th>题型</th><th>题目</th><th>答案</th><th>操作</th></tr>${quiz.items.map((it,idx)=>`<tr><td>${quizTypeName(it.type)}</td><td>${esc(it.q)}</td><td>${quizAnswerText(it)}</td><td><button onclick="editQuizItem('${quiz.courseId}',${idx})">修改</button><button class="danger" onclick="deleteQuizItem('${quiz.courseId}',${idx})">删除</button></td></tr>`).join('')}</table>`;
}
function quizTypeName(t){return t==='choice'?'选择题':t==='truefalse'?'是非题':'配对题'}
function quizAnswerText(it){
  if(it.type==='matching') return (it.pairs||[]).map(p=>`${esc(p.left)} → ${esc(p.right)}`).join('<br>');
  return esc((it.options||[])[Number(it.answer)] ?? '未设');
}
function quizAddForm(courseId){
  return `<div class="grid"><div class="span3"><label>题型</label><select id="qa_type" onchange="renderQuizAddHint()"><option value="choice">选择题</option><option value="truefalse">是非题</option><option value="matching">配对题</option></select></div><div class="span9"><label>题目</label><input id="qa_q" placeholder="请输入题目"></div><div class="span6"><label>选项 / 配对</label><textarea id="qa_options" rows="5" placeholder="选择题：每行一个选项\n配对题：每行一组，例如 AI=聪明小帮手\n是非题可留空"></textarea></div><div class="span3"><label>正确答案</label><input id="qa_answer" placeholder="选择题填 1/2/3；是非题填 是/不是"></div><div class="span3"><label>&nbsp;</label><button class="green" onclick="addQuizItem('${courseId}')">新增题目</button></div></div><p id="quizAddHint" class="muted">选择题：选项每行一个，正确答案填第几个选项，例如 1。</p>`;
}
window.renderQuizAddHint=()=>{const t=$('#qa_type')?.value; const h=$('#quizAddHint'); if(!h)return; h.textContent=t==='matching'?'配对题：每行一组，用 = 分隔，例如 AI=聪明小帮手。':t==='truefalse'?'是非题：正确答案填「是」或「不是」。':'选择题：选项每行一个，正确答案填第几个选项，例如 1。'};
window.addQuizItem=(courseId)=>{
  const type=$('#qa_type').value, q=$('#qa_q').value.trim(); if(!q)return toast('请输入题目');
  const quiz=getQuiz(courseId); let item;
  if(type==='matching'){
    const pairs=$('#qa_options').value.split('\n').map(x=>x.trim()).filter(Boolean).map(line=>{const [l,...r]=line.split('=');return {left:(l||'').trim(),right:(r.join('=')||'').trim()}}).filter(p=>p.left&&p.right);
    if(!pairs.length)return toast('请用 AI=聪明小帮手 的格式输入配对');
    item={id:uid('q'),type,q,pairs};
  }else if(type==='truefalse'){
    const ans=$('#qa_answer').value.trim(); item={id:uid('q'),type,q,options:['是','不是'],answer:ans==='不是'?1:0};
  }else{
    const options=$('#qa_options').value.split('\n').map(x=>x.trim()).filter(Boolean); if(options.length<2)return toast('选择题至少需要两个选项');
    const answer=Math.max(0,Math.min(options.length-1,(Number($('#qa_answer').value)||1)-1)); item={id:uid('q'),type,q,options,answer};
  }
  quiz.items.push(item); save(); toast('题目已新增'); render();
};
window.editQuizItem=(courseId,idx)=>{
  const it=getQuiz(courseId).items[idx];
  const q=prompt('修改题目',it.q); if(q===null)return; it.q=q.trim()||it.q;
  if(it.type==='matching'){
    const val=prompt('修改配对，每行一组：左=右',(it.pairs||[]).map(p=>`${p.left}=${p.right}`).join('\n')); if(val!==null){it.pairs=val.split('\n').map(x=>x.trim()).filter(Boolean).map(line=>{const [l,...r]=line.split('=');return {left:(l||'').trim(),right:(r.join('=')||'').trim()}}).filter(p=>p.left&&p.right)}
  }else{
    const opts=prompt('修改选项，每行一个',(it.options||[]).join('\n')); if(opts!==null)it.options=opts.split('\n').map(x=>x.trim()).filter(Boolean);
    const ans=prompt('正确答案编号，从 1 开始',String(Number(it.answer)+1)); if(ans!==null)it.answer=Math.max(0,Math.min((it.options||[]).length-1,(Number(ans)||1)-1));
  }
  save(); render();
};
window.deleteQuizItem=(courseId,idx)=>{if(!confirm('确定删除这道题？'))return; getQuiz(courseId).items.splice(idx,1); save(); render();};
const oldNavItems = navItems;
navItems = function(){
  const items = oldNavItems();
  if(state.role==='admin' && !items.some(x=>x[0]==='quizBank')) items.splice(5,0,['quizBank','❓ 测验题库']);
  return items;
};
const oldPageTitle = pageTitle;
pageTitle = function(){return state.view==='quizBank'?'每周小测验题库':oldPageTitle();};
const oldRender2 = render;
render = function(){ensureWeeklyQuizzes(); if(state.view==='quizBank') return quizBankView(); return oldRender2();};
ensureWeeklyQuizzes(); save(); render();

// ===== Interface layout + theme enhancement =====
function getTheme(){ return store.get('lead_ui_theme', d().settings.uiTheme || 'light'); }
function applyTheme(){
  const theme = getTheme();
  document.body.classList.remove('theme-light','theme-dark','theme-system');
  document.body.classList.add('theme-'+theme);
  d().settings.uiTheme = theme;
}
window.setUiTheme = v => { store.set('lead_ui_theme', v); d().settings.uiTheme = v; save(); applyTheme(); render(); };
function themeSelector(){
  const t = getTheme();
  return `<label>介面模式</label><select onchange="setUiTheme(this.value)"><option value="light" ${t==='light'?'selected':''}>亮色介面</option><option value="dark" ${t==='dark'?'selected':''}>暗色介面</option><option value="system" ${t==='system'?'selected':''}>跟随系统</option></select>`;
}
statCards = function(stus=visibleStudents()){
  const items = [
    ['🏫', d().schools.length, '学校'],
    ['👩‍🏫', d().teachers.length, '老师'],
    ['🏛️', visibleClasses().length, '可见班级'],
    ['👧', stus.length, '可见学生'],
    ['📈', completionFor(stus)+'%', '平均完成率'],
    ['📚', d().materials.length, '已上传教材']
  ];
  return items.map(([icon,num,label])=>`<div class="card statCard span2"><div class="statIcon">${icon}</div><b>${num}</b><span>${label}</span></div>`).join('');
};
layout = function(content){
  ensureDefaults(); applyTheme();
  const nav=navItems().map(([v,l])=>`<button class="${state.view===v?'blue':'secondary'}" onclick="go('${v}')">${l}</button>`).join('');
  app.innerHTML=`<div class="shell"><aside class="side"><div class="logo"><div class="tiger">🤖</div><div><h1>${esc(d().settings.platformName)}</h1><p>管理测试版</p></div></div><div class="nav">${nav}<button class="secondary" onclick="logout()">↩ 切换身份</button><button class="secondary" onclick="resetDemo()">↺ 重置测试数据</button></div><div class="card mini"><b>当前身份：${roleName()}</b>${contextPanel()}${themeSelector()}</div></aside><main class="main"><div class="topbar"><div><h2>${pageTitle()}</h2><p class="muted">${esc(state.role==='admin'?'总后台：设定、数据、教材与权限':roleName()+'：已依权限过滤资料')}</p></div><span class="badge blue">${new Date().toLocaleDateString('zh-MY')}</span></div>${content}</main></div>`;
};
if(window.matchMedia){
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change',()=>{ if(getTheme()==='system'){ applyTheme(); render(); }});
}
applyTheme();
save();
render();

// ===== Login / Account permission enhancement =====
function ensureAccounts(){
  d().accounts = d().accounts || [];
  const add=(acc)=>{ if(!d().accounts.some(a=>a.username===acc.username)) d().accounts.push(acc); };
  add({id:'acc_admin',username:'admin',password:'admin123',type:'admin',name:'总管理员'});
  add({id:'acc_pz',username:'pzadmin',password:'pz123',type:'school',name:'培智小学管理员',schoolId:'sch_peizhi'});
  add({id:'acc_xh',username:'xhadmin',password:'xh123',type:'school',name:'新华小学管理员',schoolId:'sch_xinhua'});
  add({id:'acc_mz',username:'mzadmin',password:'mz123',type:'school',name:'明智小学管理员',schoolId:'sch_mingzhi'});
  d().teachers.forEach((t,i)=>add({id:'acc_'+t.id,username:t.username||t.id.replace('t_',''),password:t.password||'123456',type:'teacher',name:t.name,teacherId:t.id,schoolId:t.schoolId}));
  d().students.forEach((s,i)=>add({id:'acc_'+s.id,username:s.username||s.id,password:s.password||'123456',type:'student',name:s.name,studentId:s.id,schoolId:s.schoolId}));
}
ensureAccounts();
state.auth = store.get('lead_auth', null);
function currentAccount(){return state.auth ? (d().accounts||[]).find(a=>a.username===state.auth.username) : null;}
function applyAuth(acc){
  state.auth={username:acc.username,type:acc.type};
  if(acc.type==='admin'){state.role='admin';state.userId='admin';state.schoolId=d().schools[0]?.id;}
  if(acc.type==='school'){state.role='school';state.userId=acc.id;state.schoolId=acc.schoolId;}
  if(acc.type==='teacher'){state.role='teacher';state.userId=acc.teacherId;state.schoolId=acc.schoolId;state.classId=teacherClasses(acc.teacherId)[0]?.id;}
  if(acc.type==='student'){state.role='student';state.userId=acc.studentId;const s=student(acc.studentId);state.schoolId=s?.schoolId;state.classId=s?.classId;}
  state.view='dashboard';saveAuth();render();
}
function saveAuth(){save();store.set('lead_auth',state.auth)}
function login(){
  const theme=store.get('lead_theme','light');
  app.setAttribute('data-theme',theme);
  app.innerHTML=`<div class="login authLogin"><div class="hero"><h1>LEAD AI 思维教学平台</h1><p>请使用账号密码登入。后台、学校、老师、学生会依账号权限显示不同资料。</p></div><div class="loginPanel card"><h2>登入平台</h2><label>账号</label><input id="loginUser" placeholder="例如：admin"><label>密码</label><input id="loginPass" type="password" placeholder="请输入密码"><button class="blue" onclick="doLogin()">登入</button><p class="muted">总管理账号：admin　密码：admin123</p><div class="demoAccounts"><b>测试学校管理员：</b><br>pzadmin / pz123　培智小学<br>xhadmin / xh123　新华小学<br>mzadmin / mz123　明智小学<br><br><b>测试老师 / 学生：</b><br>lee / 123456　李老师<br>s001 / 123456　陈小明</div></div></div>`;
}
window.doLogin=()=>{
  ensureAccounts();
  const u=$('#loginUser').value.trim(), p=$('#loginPass').value;
  const acc=(d().accounts||[]).find(a=>a.username===u && a.password===p);
  if(!acc)return toast('账号或密码不正确');
  applyAuth(acc);
};
window.logout=()=>{state.auth=null;state.role=null;store.del('lead_auth');save();render()};
window.resetDemo=()=>{if(confirm('确定重置所有测试资料？登入资料也会重置。')){['lead_db','lead_progress','lead_scores','lead_submissions','lead_auth','lead_role','lead_user','lead_school','lead_class'].forEach(k=>store.del(k));location.reload()}};
function ensureDefaults(){
  ensureAccounts();
  const acc=currentAccount();
  if(!acc){state.auth=null;state.role=null;return;}
  if(acc.type==='admin'){state.role='admin';}
  if(acc.type==='school'){state.role='school';state.schoolId=acc.schoolId;}
  if(acc.type==='teacher'){state.role='teacher';state.userId=acc.teacherId;state.schoolId=acc.schoolId;const list=teacherClasses(state.userId); if(!list.some(c=>c.id===state.classId)) state.classId=list[0]?.id;}
  if(acc.type==='student'){state.role='student';state.userId=acc.studentId;const s=student(acc.studentId); if(s){state.schoolId=s.schoolId;state.classId=s.classId;}}
  if(!course()) state.courseId=d().courses[0]?.id;
  const vc=visibleCourses(); if(vc.length&&!vc.some(c=>c.id===state.courseId)) state.courseId=vc[0].id;
}
function roleName(){return {teacher:'老师端',student:'学生端',school:'学校管理端',admin:'总后台'}[state.role]||''}
function navItems(){
  if(state.role==='teacher')return [['dashboard','🏠 老师总览'],['courses','📚 教材课程'],['teach','🖥️ 上课播放'],['studentTasks','📝 作业批改'],['reports','📊 班级报告']];
  if(state.role==='student')return [['dashboard','🏠 我的首页'],['courses','📚 我的教材'],['studentTasks','📝 我的作业'],['cert','🏅 徽章证书']];
  if(state.role==='school')return [['dashboard','🏫 学校总览'],['adminData','🧩 老师/学生名单'],['upload','⬆️ 教材上传'],['permissions','🔐 权限设定'],['schoolTeachers','👩‍🏫 老师学生'],['reports','📊 学校数据'],['cert','🏅 证书名单']];
  return [['dashboard','🛠️ 后台总览'],['adminData','🧩 新增修改删除'],['upload','⬆️ 教材上传'],['permissions','🔐 权限设定'],['courses','📚 课程库'],['quizBank','❓ 测验题库'],['reports','📊 全平台数据'],['cert','🏅 证书管理']];
}
function contextPanel(){
  const acc=currentAccount();
  const schoolName= state.schoolId ? school(state.schoolId)?.name : '-';
  if(state.role==='admin')return `<p><b>登入账号：</b>${esc(acc?.username||'')}</p><p class="muted">总管理员可管理全部学校、课程、教材、测验、证书与权限。</p>${themeSelector()}`;
  if(state.role==='school')return `<p><b>登入账号：</b>${esc(acc?.username||'')}</p><p><b>学校：</b>${esc(schoolName)}</p><p class="muted">学校管理员只能管理本校老师、班级、学生与本校资料。</p>${themeSelector()}`;
  if(state.role==='teacher')return `<p><b>登入账号：</b>${esc(acc?.username||'')}</p><p><b>学校：</b>${esc(schoolName)}</p><p><b>老师：</b>${esc(teacher(state.userId)?.name||'')}</p><label>正在查看班级</label><select onchange="state.classId=this.value;saveAuth();render()">${teacherClasses(state.userId).map(c=>`<option value="${c.id}" ${c.id===state.classId?'selected':''}>${esc(c.name)}</option>`).join('')}</select><p class="muted">授权教材：${teacherAllowedCourses(state.userId).length} 课</p>${themeSelector()}`;
  if(state.role==='student')return `<p><b>登入账号：</b>${esc(acc?.username||'')}</p><p><b>学生：</b>${esc(student(state.userId)?.name||'')}</p><p><b>班级：</b>${esc(cls(state.classId)?.name||'')}</p><p class="muted">可用教材：${studentAllowedCourses(state.userId).length} 课</p>${themeSelector()}`;
  return themeSelector();
}
function themeSelector(){
  const v=store.get('lead_theme','light');
  return `<label>介面模式</label><select onchange="setThemeMode(this.value)"><option value="light" ${v==='light'?'selected':''}>亮色介面</option><option value="dark" ${v==='dark'?'selected':''}>暗色介面</option><option value="system" ${v==='system'?'selected':''}>跟随系统</option></select>`;
}
function layout(content){
  ensureDefaults(); if(!state.auth)return login();
  const nav=navItems().map(([v,l])=>`<button class="${state.view===v?'blue':'secondary'}" onclick="go('${v}')">${l}</button>`).join('');
  const theme=store.get('lead_theme','light');
  app.setAttribute('data-theme',theme);
  app.innerHTML=`<div class="shell"><aside class="side"><div class="logo"><div class="tiger">🤖</div><div><h1>${esc(d().settings.platformName)}</h1><p>管理测试版</p></div></div><div class="nav">${nav}<button class="secondary" onclick="logout()">↩ 登出</button><button class="secondary" onclick="resetDemo()">↺ 重置测试数据</button></div><div class="card mini"><b>当前身份：${roleName()}</b>${contextPanel()}</div></aside><main class="main"><div class="topbar"><div><h2>${pageTitle()}</h2><p class="muted">${esc(state.role==='admin'?'总后台：设定、数据、教材与权限':roleName()+'：已依登入账号过滤资料')}</p></div><span class="badge blue">${new Date().toLocaleDateString('zh-MY')}</span></div>${content}</main></div>`;
}
function pageTitle(){return {dashboard:'总览',adminData:state.role==='school'?'本校老师与学生名单':'新增 / 修改 / 删除',upload:'教材上传',permissions:'年段与教材权限设定',courses:'教材与课程库',teach:'上课播放',studentTasks:'作业与测验',reports:'数据报告',schoolTeachers:'本校老师与学生',cert:'徽章与证书',quizBank:'测验题库'}[state.view]||'平台'}

// visibility helpers for school admin CRUD
function canManageSchoolId(sid){return state.role==='admin' || (state.role==='school' && state.schoolId===sid)}
function scopedSchools(){return state.role==='school'?d().schools.filter(s=>s.id===state.schoolId):d().schools}
function scopedTeachers(){return state.role==='school'?d().teachers.filter(t=>t.schoolId===state.schoolId):d().teachers}
function scopedClasses(){return state.role==='school'?d().classes.filter(c=>c.schoolId===state.schoolId):d().classes}
function scopedStudents(){return state.role==='school'?d().students.filter(s=>s.schoolId===state.schoolId):d().students}

function adminDataView(){
  const tabs = state.role==='school' ? [['teachers','老师账号'],['classes','班级'],['students','学生账号'],['import','名单导入']] : [['schools','学校'],['teachers','老师'],['classes','班级'],['students','学生'],['courses','课程'],['accounts','账号']];
  const current=store.get('lead_crud_tab',tabs[0][0]);
  const safe=tabs.some(x=>x[0]===current)?current:tabs[0][0];
  layout(`<div class="grid"><div class="card span12"><h3>${state.role==='school'?'本校资料管理':'新增 / 修改 / 删除资料'}</h3><p class="muted">${state.role==='school'?'学校管理员可上传与维护本校老师、班级、学生账号；不能查看其他学校资料。':'总管理员可管理全部学校、老师、学生、课程与账号。'}</p><div class="tabs">${tabs.map(([k,l])=>`<button onclick="crudTab('${k}')">${l}</button>`).join('')}</div><div id="crudBox">${crudSection(safe)}</div></div></div>`);
}
function crudSection(t){if(t==='schools')return crudSchools(); if(t==='teachers')return crudTeachers(); if(t==='classes')return crudClasses(); if(t==='students')return crudStudents(); if(t==='accounts')return accountTable(); if(t==='import')return importPanel(); return crudCourses()}
function accountFor(type,refId){return (d().accounts||[]).find(a=>(type==='teacher'&&a.teacherId===refId)||(type==='student'&&a.studentId===refId)||(type==='school'&&a.schoolId===refId&&a.type==='school'))}
function crudSchools(){return `<h3>学校管理</h3><div class="formLine"><input id="schName" placeholder="学校名称"><input id="schState" placeholder="州属"><select id="schStatus"><option>已授权</option><option>试用中</option><option>暂停</option></select><input id="schUser" placeholder="学校管理员账号"><input id="schPass" placeholder="学校管理员密码"><button onclick="addSchool()">新增学校</button></div><table class="table"><tr><th>学校</th><th>州属</th><th>状态</th><th>学校管理员账号</th><th>操作</th></tr>${d().schools.map(s=>{const acc=accountFor('school',s.id);return `<tr><td><input value="${esc(s.name)}" onchange="editSchool('${s.id}','name',this.value)"></td><td><input value="${esc(s.state)}" onchange="editSchool('${s.id}','state',this.value)"></td><td><select onchange="editSchool('${s.id}','status',this.value)">${['已授权','试用中','暂停'].map(x=>`<option ${x===s.status?'selected':''}>${x}</option>`).join('')}</select></td><td><input value="${esc(acc?.username||'')}" onchange="updateAccountField('${acc?.id||''}','username',this.value)"><input value="${esc(acc?.password||'')}" onchange="updateAccountField('${acc?.id||''}','password',this.value)"></td><td><button class="danger" onclick="deleteSchool('${s.id}')">删除</button></td></tr>`}).join('')}</table>`}
window.addSchool=()=>{const name=$('#schName').value.trim(); if(!name)return toast('请输入学校名称'); const id=uid('sch'); d().schools.push({id,name,state:$('#schState').value.trim()||'-',status:$('#schStatus').value}); const u=$('#schUser').value.trim()||id.replace('sch_','')+'admin'; const p=$('#schPass').value.trim()||'123456'; d().accounts.push({id:uid('acc'),username:u,password:p,type:'school',name:name+'管理员',schoolId:id});saveAuth();render()};
function crudTeachers(){const list=scopedTeachers(); const schoolOptions=scopedSchools().map(s=>`<option value="${s.id}">${esc(s.name)}</option>`).join(''); return `<h3>老师管理</h3><div class="formLine"><input id="tName" placeholder="老师姓名"><input id="tEmail" placeholder="email"><input id="tUser" placeholder="登入账号"><input id="tPass" placeholder="登入密码"><select id="tSchool">${schoolOptions}</select><button onclick="addTeacher()">新增老师</button></div><table class="table"><tr><th>老师</th><th>Email</th><th>学校</th><th>登入账号 / 密码</th><th>授权</th><th>操作</th></tr>${list.map(t=>{const acc=accountFor('teacher',t.id);return `<tr><td><input value="${esc(t.name)}" onchange="editTeacher('${t.id}','name',this.value)"></td><td><input value="${esc(t.email)}" onchange="editTeacher('${t.id}','email',this.value)"></td><td>${state.role==='school'?esc(school(t.schoolId)?.name):`<select onchange="editTeacher('${t.id}','schoolId',this.value)">${d().schools.map(s=>`<option value="${s.id}" ${s.id===t.schoolId?'selected':''}>${esc(s.name)}</option>`).join('')}</select>`}</td><td><input value="${esc(acc?.username||'')}" onchange="updateAccountField('${acc?.id||''}','username',this.value)"><input value="${esc(acc?.password||'')}" onchange="updateAccountField('${acc?.id||''}','password',this.value)"></td><td>${(t.allowedGrades||[]).join('、')||'未设'}<br>${teacherAllowedCourses(t.id).length} 课</td><td><button onclick="openPerm('teacher','${t.id}')">设权限</button><button class="danger" onclick="deleteTeacher('${t.id}')">删除</button></td></tr>`}).join('')}</table>`}
window.addTeacher=()=>{const name=$('#tName').value.trim(); if(!name)return toast('请输入老师姓名'); const schoolId=state.role==='school'?state.schoolId:$('#tSchool').value; const id=uid('t'); d().teachers.push({id,name,email:$('#tEmail').value.trim(),schoolId,allowedGrades:[],allowedCourseIds:[]}); d().accounts.push({id:uid('acc'),username:$('#tUser').value.trim()||id.replace('t_',''),password:$('#tPass').value.trim()||'123456',type:'teacher',name,teacherId:id,schoolId});saveAuth();render()};
window.editTeacher=(id,k,v)=>{const t=teacher(id); if(!t||!canManageSchoolId(t.schoolId))return toast('没有权限');t[k]=v;if(k==='schoolId'){d().classes.filter(c=>c.teacherId===id).forEach(c=>c.schoolId=v); const acc=accountFor('teacher',id); if(acc)acc.schoolId=v;}saveAuth();toast('已修改')};
window.deleteTeacher=id=>{const t=teacher(id); if(!t||!canManageSchoolId(t.schoolId))return toast('没有权限'); if(!confirm('确定删除老师？该老师班级将变成未分配。'))return; d().classes.forEach(c=>{if(c.teacherId===id)c.teacherId=''}); d().teachers=d().teachers.filter(x=>x.id!==id); d().accounts=d().accounts.filter(a=>a.teacherId!==id);saveAuth();render()};
function crudClasses(){const list=scopedClasses(); const teacherOptions=scopedTeachers().map(t=>`<option value="${t.id}">${esc(t.name)}</option>`).join(''); return `<h3>班级管理</h3><div class="formLine"><input id="cName" placeholder="班级名称"><select id="cGrade">${grades.map(g=>`<option>${g}</option>`).join('')}</select>${state.role==='admin'?`<select id="cSchool">${d().schools.map(s=>`<option value="${s.id}">${esc(s.name)}</option>`).join('')}</select>`:''}<select id="cTeacher"><option value="">未分配</option>${teacherOptions}</select><button onclick="addClass()">新增班级</button></div><table class="table"><tr><th>班级</th><th>年级</th><th>学校</th><th>老师</th><th>教材</th><th>操作</th></tr>${list.map(c=>`<tr><td><input value="${esc(c.name)}" onchange="editClass('${c.id}','name',this.value)"></td><td><select onchange="editClass('${c.id}','grade',this.value)">${grades.map(g=>`<option ${g===c.grade?'selected':''}>${g}</option>`).join('')}</select></td><td>${esc(school(c.schoolId)?.name)}</td><td><select onchange="editClass('${c.id}','teacherId',this.value)"><option value="">未分配</option>${scopedTeachers().map(t=>`<option value="${t.id}" ${t.id===c.teacherId?'selected':''}>${esc(t.name)}</option>`).join('')}</select></td><td>${classAllowedCourses(c.id).length} 课</td><td><button onclick="openPerm('class','${c.id}')">设教材</button><button class="danger" onclick="deleteClass('${c.id}')">删除</button></td></tr>`).join('')}</table>`}
window.addClass=()=>{const name=$('#cName').value.trim(); if(!name)return toast('请输入班级名称'); const schoolId=state.role==='school'?state.schoolId:$('#cSchool').value; d().classes.push({id:uid('c'),name,grade:$('#cGrade').value,schoolId,teacherId:$('#cTeacher').value,assignedCourseIds:[]});saveAuth();render()};
window.editClass=(id,k,v)=>{const c=cls(id); if(!c||!canManageSchoolId(c.schoolId))return toast('没有权限'); c[k]=v;if(k==='teacherId'){const t=teacher(v); if(t)c.schoolId=t.schoolId;}saveAuth();toast('已修改')};
window.deleteClass=id=>{const c=cls(id); if(!c||!canManageSchoolId(c.schoolId))return toast('没有权限'); if(!confirm('确定删除班级？学生将保留但无班级。'))return; d().students.forEach(s=>{if(s.classId===id)s.classId=''}); d().classes=d().classes.filter(x=>x.id!==id);saveAuth();render()};
function crudStudents(){const list=scopedStudents(); return `<h3>学生管理</h3><div class="formLine"><input id="sName" placeholder="学生姓名"><input id="sUser" placeholder="登入账号"><input id="sPass" placeholder="登入密码"><select id="sClass">${scopedClasses().map(c=>`<option value="${c.id}">${esc(school(c.schoolId)?.name)}｜${esc(c.name)}</option>`).join('')}</select><button onclick="addStudent()">新增学生</button></div><table class="table"><tr><th>学生</th><th>学校/班级</th><th>登入账号 / 密码</th><th>授权</th><th>操作</th></tr>${list.map(s=>{const acc=accountFor('student',s.id);return `<tr><td><input value="${esc(s.name)}" onchange="editStudent('${s.id}','name',this.value)"></td><td><select onchange="moveStudent('${s.id}',this.value)">${scopedClasses().map(c=>`<option value="${c.id}" ${c.id===s.classId?'selected':''}>${esc(school(c.schoolId)?.name)}｜${esc(c.name)}</option>`).join('')}</select></td><td><input value="${esc(acc?.username||'')}" onchange="updateAccountField('${acc?.id||''}','username',this.value)"><input value="${esc(acc?.password||'')}" onchange="updateAccountField('${acc?.id||''}','password',this.value)"></td><td>${(s.allowedGrades||[]).join('、')||'未设'}<br>${studentAllowedCourses(s.id).length} 课</td><td><button onclick="openPerm('student','${s.id}')">设权限</button><button class="danger" onclick="deleteStudent('${s.id}')">删除</button></td></tr>`}).join('')}</table>`}
window.addStudent=()=>{const name=$('#sName').value.trim(); const c=cls($('#sClass').value); if(!name||!c)return toast('请输入学生姓名'); if(!canManageSchoolId(c.schoolId))return toast('没有权限'); const id=uid('s'); d().students.push({id,name,schoolId:c.schoolId,classId:c.id,allowedGrades:[c.grade],allowedCourseIds:c.assignedCourseIds||[]}); d().accounts.push({id:uid('acc'),username:$('#sUser').value.trim()||id,password:$('#sPass').value.trim()||'123456',type:'student',name,studentId:id,schoolId:c.schoolId});saveAuth();render()};
window.editStudent=(id,k,v)=>{const s=student(id); if(!s||!canManageSchoolId(s.schoolId))return toast('没有权限'); s[k]=v; const acc=accountFor('student',id); if(k==='name'&&acc)acc.name=v; saveAuth();toast('已修改')};
window.moveStudent=(id,cid)=>{const c=cls(cid),s=student(id); if(!s||!c||!canManageSchoolId(s.schoolId)||!canManageSchoolId(c.schoolId))return toast('没有权限'); s.classId=cid;s.schoolId=c.schoolId; const acc=accountFor('student',id); if(acc)acc.schoolId=c.schoolId;saveAuth();toast('已移动')};
window.deleteStudent=id=>{const s=student(id); if(!s||!canManageSchoolId(s.schoolId))return toast('没有权限'); if(!confirm('确定删除学生？'))return; d().students=d().students.filter(x=>x.id!==id); d().accounts=d().accounts.filter(a=>a.studentId!==id); delete state.progress[id]; delete state.scores[id]; state.submissions=state.submissions.filter(x=>x.studentId!==id);saveAuth();render()};
window.updateAccountField=(accId,k,v)=>{const acc=(d().accounts||[]).find(a=>a.id===accId); if(!acc)return toast('找不到账号'); if(state.role==='school'&&acc.schoolId!==state.schoolId)return toast('没有权限'); acc[k]=v; saveAuth(); toast('账号已更新')};
function accountTable(){return `<h3>账号清单</h3><table class="table"><tr><th>身份</th><th>姓名</th><th>账号</th><th>密码</th><th>学校</th></tr>${(d().accounts||[]).map(a=>`<tr><td>${esc(a.type)}</td><td>${esc(a.name||'')}</td><td><input value="${esc(a.username)}" onchange="updateAccountField('${a.id}','username',this.value)"></td><td><input value="${esc(a.password)}" onchange="updateAccountField('${a.id}','password',this.value)"></td><td>${esc(school(a.schoolId)?.name||'-')}</td></tr>`).join('')}</table>`}
function importPanel(){return `<h3>名单导入</h3><div class="grid"><div class="card span6"><h3>导入老师名单</h3><p class="muted">每行格式：老师姓名,Email,账号,密码</p><textarea id="importTeachers" rows="8" placeholder="王老师,wang@test.com,wang,123456"></textarea><button onclick="importTeachers()">导入老师</button></div><div class="card span6"><h3>导入学生名单</h3><p class="muted">每行格式：学生姓名,班级名称,账号,密码。班级名称需先建立。</p><textarea id="importStudents" rows="8" placeholder="李小华,一年级 A 班,s1001,123456"></textarea><button onclick="importStudents()">导入学生</button></div></div>`}
window.importTeachers=()=>{const lines=$('#importTeachers').value.split(/\n+/).map(x=>x.trim()).filter(Boolean); let count=0; lines.forEach(line=>{const [name,email,user,pass]=line.split(',').map(x=>(x||'').trim()); if(name){const id=uid('t'); d().teachers.push({id,name,email:email||'',schoolId:state.schoolId,allowedGrades:[],allowedCourseIds:[]}); d().accounts.push({id:uid('acc'),username:user||id,password:pass||'123456',type:'teacher',name,teacherId:id,schoolId:state.schoolId}); count++;}}); saveAuth(); toast('已导入 '+count+' 位老师'); render();};
window.importStudents=()=>{const lines=$('#importStudents').value.split(/\n+/).map(x=>x.trim()).filter(Boolean); let count=0,fail=0; lines.forEach(line=>{const [name,className,user,pass]=line.split(',').map(x=>(x||'').trim()); const c=scopedClasses().find(x=>x.name===className); if(name&&c){const id=uid('s'); d().students.push({id,name,schoolId:state.schoolId,classId:c.id,allowedGrades:[c.grade],allowedCourseIds:c.assignedCourseIds||[]}); d().accounts.push({id:uid('acc'),username:user||id,password:pass||'123456',type:'student',name,studentId:id,schoolId:state.schoolId}); count++;} else fail++;}); saveAuth(); toast('已导入 '+count+' 位学生，失败 '+fail+' 行'); render();};

// protect school upload visibility slightly
const oldUploadView = uploadView;
uploadView = function(){
  oldUploadView();
  if(state.role==='school'){
    const sel=$('#matAudience');
    // school admins can still upload teacher/student/school material; record is tagged by school
  }
};

// final auth render
ensureAccounts();
saveAuth();
render();

// ===== Final fix: single theme selector + admin data scope =====
function adminScope(){ return store.get('lead_admin_scope','all'); }
function scopedSchoolIds(){
  if(state.role==='admin'){
    const sc=adminScope();
    if(sc==='all') return d().schools.map(s=>s.id);
    return d().schools.some(s=>s.id===sc) ? [sc] : d().schools.map(s=>s.id);
  }
  if(state.role==='school') return [state.schoolId];
  if(state.role==='teacher') return [teacher(state.userId)?.schoolId].filter(Boolean);
  if(state.role==='student') return [student(state.userId)?.schoolId].filter(Boolean);
  return d().schools.map(s=>s.id);
}
function scopeTitle(){
  if(state.role!=='admin') return '';
  const sc=adminScope();
  return sc==='all' ? '全部学校数据' : (school(sc)?.name || '指定学校')+' 数据';
}
function adminScopeSelector(){
  if(state.role!=='admin') return '';
  const sc=adminScope();
  return `<label>数据范围</label><select onchange="setAdminScope(this.value)"><option value="all" ${sc==='all'?'selected':''}>全部学校</option>${d().schools.map(s=>`<option value="${s.id}" ${sc===s.id?'selected':''}>${esc(s.name)}</option>`).join('')}</select><p class="muted">总管理可查看全部数据，也可只看指定学校数据。</p>`;
}
window.setAdminScope=(v)=>{store.set('lead_admin_scope',v); if(v!=='all') state.schoolId=v; saveAuth?.(); render();};
function scopedSchoolsForStats(){ const ids=scopedSchoolIds(); return d().schools.filter(s=>ids.includes(s.id)); }
function scopedTeachersForStats(){ const ids=scopedSchoolIds(); return d().teachers.filter(t=>ids.includes(t.schoolId)); }
function scopedClassesForStats(){ const ids=scopedSchoolIds(); return d().classes.filter(c=>ids.includes(c.schoolId)); }
function scopedStudentsForStats(){ const ids=scopedSchoolIds(); return d().students.filter(s=>ids.includes(s.schoolId)); }
function scopedMaterialsForStats(){
  // Demo materials are mostly global. For now count all uploaded records in full scope, or school-tagged/global records in one-school scope.
  if(state.role==='admin' && adminScope()!=='all') return d().materials.filter(m=>!m.schoolId || m.schoolId===adminScope());
  if(state.role==='school') return d().materials.filter(m=>!m.schoolId || m.schoolId===state.schoolId);
  return d().materials;
}
visibleStudents = function(){
  if(state.role==='student')return [student(state.userId)].filter(Boolean);
  if(state.role==='teacher')return classStudents(state.classId);
  if(state.role==='school')return d().students.filter(s=>s.schoolId===state.schoolId);
  if(state.role==='admin')return scopedStudentsForStats();
  return d().students;
};
visibleClasses = function(){
  if(state.role==='student'){const s=student(state.userId); return s?[cls(s.classId)].filter(Boolean):[];}
  if(state.role==='teacher')return teacherClasses();
  if(state.role==='school')return schoolClasses();
  if(state.role==='admin')return scopedClassesForStats();
  return d().classes;
};
statCards = function(stus=visibleStudents()){
  const schoolsCount = state.role==='admin' ? scopedSchoolsForStats().length : (state.role==='school'?1:d().schools.length);
  const teachersCount = state.role==='admin' ? scopedTeachersForStats().length : (state.role==='school'?schoolTeachers().length:d().teachers.length);
  const materialsCount = scopedMaterialsForStats().length;
  const items = [
    ['🏫', schoolsCount, '学校'],
    ['👩‍🏫', teachersCount, '老师'],
    ['🏛️', visibleClasses().length, '可见班级'],
    ['👧', stus.length, '可见学生'],
    ['📈', completionFor(stus)+'%', '平均完成率'],
    ['📚', materialsCount, '已上传教材']
  ];
  return items.map(([icon,num,label])=>`<div class="card statCard span2"><div class="statIcon">${icon}</div><b>${num}</b><span>${label}</span></div>`).join('');
};
contextPanel = function(){
  const acc=currentAccount();
  const schoolName= state.schoolId ? school(state.schoolId)?.name : '-';
  if(state.role==='admin')return `<p><b>登入账号：</b>${esc(acc?.username||'')}</p>${adminScopeSelector()}${themeSelector()}`;
  if(state.role==='school')return `<p><b>登入账号：</b>${esc(acc?.username||'')}</p><p><b>学校：</b>${esc(schoolName)}</p><p class="muted">学校管理员只能管理本校老师、班级、学生与本校资料。</p>${themeSelector()}`;
  if(state.role==='teacher')return `<p><b>登入账号：</b>${esc(acc?.username||'')}</p><p><b>学校：</b>${esc(schoolName)}</p><p><b>老师：</b>${esc(teacher(state.userId)?.name||'')}</p><label>正在查看班级</label><select onchange="state.classId=this.value;saveAuth();render()">${teacherClasses(state.userId).map(c=>`<option value="${c.id}" ${c.id===state.classId?'selected':''}>${esc(c.name)}</option>`).join('')}</select><p class="muted">授权教材：${teacherAllowedCourses(state.userId).length} 课</p>${themeSelector()}`;
  if(state.role==='student')return `<p><b>登入账号：</b>${esc(acc?.username||'')}</p><p><b>学生：</b>${esc(student(state.userId)?.name||'')}</p><p><b>班级：</b>${esc(cls(state.classId)?.name||'')}</p><p class="muted">可用教材：${studentAllowedCourses(state.userId).length} 课</p>${themeSelector()}`;
  return themeSelector();
};
layout = function(content){
  ensureDefaults(); if(!state.auth)return login();
  const nav=navItems().map(([v,l])=>`<button class="${state.view===v?'blue':'secondary'}" onclick="go('${v}')">${l}</button>`).join('');
  const theme=store.get('lead_theme','light');
  app.setAttribute('data-theme',theme);
  document.body.classList.remove('theme-light','theme-dark','theme-system');
  document.body.classList.add('theme-'+theme);
  const subtitle = state.role==='admin' ? `总后台：${scopeTitle()}｜设定、数据、教材与权限` : roleName()+'：已依登入账号过滤资料';
  app.innerHTML=`<div class="shell"><aside class="side"><div class="logo"><div class="tiger">🤖</div><div><h1>${esc(d().settings.platformName)}</h1><p>管理测试版</p></div></div><div class="nav">${nav}<button class="secondary" onclick="logout()">↩ 登出</button><button class="secondary" onclick="resetDemo()">↺ 重置测试数据</button></div><div class="card mini"><b>当前身份：${roleName()}</b>${contextPanel()}</div></aside><main class="main"><div class="topbar"><div><h2>${pageTitle()}</h2><p class="muted">${esc(subtitle)}</p></div><span class="badge blue">${new Date().toLocaleDateString('zh-MY')}</span></div>${content}</main></div>`;
};
adminDash = function(){
  const schools = state.role==='admin' ? scopedSchoolsForStats() : d().schools;
  const teachers = state.role==='admin' ? scopedTeachersForStats() : d().teachers;
  return `<div class="card span12"><h3>后台管理入口 ${state.role==='admin'?`｜${scopeTitle()}`:''}</h3><div class="actions"><button onclick="go('adminData')">新增 / 修改 / 删除</button><button class="blue" onclick="go('upload')">上传教材</button><button class="green" onclick="go('permissions')">设定教师/学生权限</button><button class="secondary" onclick="go('reports')">查看数据报告</button></div><p class="muted">总管理员可选择查看全部学校，或只查看某一间学校的数据。CRUD 管理仍保留总管理员权限。</p></div><div class="card span6"><h3>学校</h3>${schoolTableScoped(schools)}</div><div class="card span6"><h3>老师</h3>${teacherTable(teachers)}</div>`;
};
function schoolTableScoped(list){return `<table class="table"><tr><th>学校</th><th>州属</th><th>状态</th><th>老师/学生</th></tr>${list.map(s=>`<tr><td>${esc(s.name)}</td><td>${esc(s.state)}</td><td>${esc(s.status)}</td><td>${d().teachers.filter(x=>x.schoolId===s.id).length} / ${d().students.filter(x=>x.schoolId===s.id).length}</td></tr>`).join('')||'<tr><td colspan="4">暂无资料</td></tr>'}</table>`}
reportsView = function(){layout(`<div class="grid">${statCards(visibleStudents())}<div class="card span12"><h3>学生明细 ${state.role==='admin'?`｜${scopeTitle()}`:''}</h3>${studentTable(visibleStudents())}</div><div class="card span6"><h3>班级进度</h3>${classProgressTable(visibleClasses())}</div><div class="card span6"><h3>权限规则</h3><table class="table"><tr><th>身份</th><th>可见资料</th></tr><tr><td>老师</td><td>教材 + 自己负责班级 + 已授权年段/课程</td></tr><tr><td>学生</td><td>自己的作业、测验、可用教材、证书</td></tr><tr><td>学校</td><td>本校老师、班级、学生、完成率</td></tr><tr><td>后台</td><td>可看全部数据，也可筛选单一学校</td></tr></table></div></div>`)};

// Make school admin upload records tagged by school for scoped stats.
const _addMaterialFromForm = window.addMaterialFromForm;
window.addMaterialFromForm = ()=>{
  const before = d().materials.length;
  _addMaterialFromForm?.();
  if(state.role==='school' && d().materials.length>before){ d().materials[d().materials.length-1].schoolId=state.schoolId; saveAuth(); }
};

// Re-render after final overrides.
render();

// ===== Final theme behavior: default dark + apply button =====
(function initDefaultDarkTheme(){
  // For this version, default to dark unless the user has deliberately applied a theme in this version.
  if(!store.get('lead_theme_user_applied', false)){
    store.set('lead_theme','dark');
    store.set('lead_ui_theme','dark');
    if(d().settings) d().settings.uiTheme='dark';
  }
})();
function currentThemeMode(){ return store.get('lead_theme','dark'); }
function applyCurrentThemeMode(){
  const theme=currentThemeMode();
  app.setAttribute('data-theme',theme);
  document.body.classList.remove('theme-light','theme-dark','theme-system');
  document.body.classList.add('theme-'+theme);
}
themeSelector = function(){
  const v=currentThemeMode();
  return `<label>介面模式</label><select id="themeChoice"><option value="light" ${v==='light'?'selected':''}>亮色介面</option><option value="dark" ${v==='dark'?'selected':''}>暗色介面</option><option value="system" ${v==='system'?'selected':''}>跟随系统</option></select><button class="secondary applyBtn" onclick="applySelectedThemeMode()">套用</button>`;
};
window.applySelectedThemeMode = ()=>{
  const v=$('#themeChoice')?.value || 'dark';
  store.set('lead_theme',v);
  store.set('lead_ui_theme',v);
  store.set('lead_theme_user_applied',true);
  if(d().settings) d().settings.uiTheme=v;
  saveAuth?.();
  applyCurrentThemeMode();
  toast('已套用介面模式');
  render();
};
// Backward compatibility if older buttons still call this function.
window.setThemeMode = v=>{
  store.set('lead_theme',v||'dark');
  store.set('lead_ui_theme',v||'dark');
  store.set('lead_theme_user_applied',true);
  if(d().settings) d().settings.uiTheme=v||'dark';
  saveAuth?.();
  applyCurrentThemeMode();
};
login = function(){
  applyCurrentThemeMode();
  app.innerHTML=`<div class="login authLogin"><div class="hero"><h1>LEAD AI 思维教学平台</h1><p>请使用账号密码登入。后台、学校、老师、学生会依账号权限显示不同资料。</p></div><div class="loginPanel card"><h2>登入平台</h2><label>账号</label><input id="loginUser" placeholder="例如：admin"><label>密码</label><input id="loginPass" type="password" placeholder="请输入密码"><button class="blue" onclick="doLogin()">登入</button><p class="muted">总管理账号：admin　密码：admin123</p><div class="demoAccounts"><b>测试学校管理员：</b><br>pzadmin / pz123　培智小学<br>xhadmin / xh123　新华小学<br>mzadmin / mz123　明智小学<br><br><b>测试老师 / 学生：</b><br>lee / 123456　李老师<br>s001 / 123456　陈小明</div></div></div>`;
};
layout = function(content){
  ensureDefaults(); if(!state.auth)return login();
  const nav=navItems().map(([v,l])=>`<button class="${state.view===v?'blue':'secondary'}" onclick="go('${v}')">${l}</button>`).join('');
  applyCurrentThemeMode();
  const subtitle = state.role==='admin' ? `总后台：${scopeTitle()}｜设定、数据、教材与权限` : roleName()+'：已依登入账号过滤资料';
  app.innerHTML=`<div class="shell"><aside class="side"><div class="logo"><div class="tiger">🤖</div><div><h1>${esc(d().settings.platformName)}</h1><p>管理测试版</p></div></div><div class="nav">${nav}<button class="secondary" onclick="logout()">↩ 登出</button><button class="secondary" onclick="resetDemo()">↺ 重置测试数据</button></div><div class="card mini"><b>当前身份：${roleName()}</b>${contextPanel()}</div></aside><main class="main"><div class="topbar"><div><h2>${pageTitle()}</h2><p class="muted">${esc(subtitle)}</p></div><span class="badge blue">${new Date().toLocaleDateString('zh-MY')}</span></div>${content}</main></div>`;
};
applyCurrentThemeMode();
render();
